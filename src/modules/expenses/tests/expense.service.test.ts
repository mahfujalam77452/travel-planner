import { describe, expect, it, vi } from 'vitest';
import { ZodError } from 'zod';
import { TripService } from '../../trips/trip.service';
import { makeTrip } from '../../trips/tests/helpers';
import { ExpenseRepository } from '../expense.repository';
import { ExpenseService } from '../expense.service';

function setup() {
  const repo = { create: vi.fn().mockResolvedValue({ id: 1 }), findByTrip: vi.fn() };
  const trips = { getOwned: vi.fn().mockResolvedValue(makeTrip()) };
  const service = new ExpenseService(repo as unknown as ExpenseRepository, trips as unknown as TripService);
  return { repo, trips, service };
}

const base = { title: 'Expense', amount: 1000, spentOn: '2026-12-20' };

describe('ExpenseService', () => {
  it('rejects an accommodation expense without nights', async () => {
    const { repo, service } = setup();

    await expect(service.add(1, 1, { ...base, category: 'accommodation' })).rejects.toBeInstanceOf(ZodError);
    expect(repo.create).not.toHaveBeenCalled();
  });

  it('saves a transport expense that has from and to', async () => {
    const { repo, service } = setup();

    await service.add(1, 1, {
      ...base,
      category: 'transport',
      details: { from: 'Dhaka', to: "Cox's Bazar" },
    });

    expect(repo.create).toHaveBeenCalledWith(
      1,
      expect.objectContaining({ category: 'transport', details: { from: 'Dhaka', to: "Cox's Bazar" } }),
    );
  });

  it('accepts a food expense without details', async () => {
    const { repo, service } = setup();

    await service.add(1, 1, { ...base, category: 'food' });

    expect(repo.create).toHaveBeenCalledTimes(1);
  });

  it('rejects an expense dated outside the trip', async () => {
    const { repo, service } = setup();

    await expect(service.add(1, 1, { ...base, spentOn: '2026-12-25', category: 'food' }))
      .rejects.toMatchObject({ status: 400, message: 'Expense date must be within the trip dates' });
    expect(repo.create).not.toHaveBeenCalled();
  });

  it('does not add an expense to a trip the user does not own', async () => {
    const { repo, trips, service } = setup();
    trips.getOwned.mockRejectedValue(new Error('Trip not found'));

    await expect(service.add(1, 2, { ...base, category: 'food' })).rejects.toThrow('Trip not found');
    expect(repo.create).not.toHaveBeenCalled();
  });
});