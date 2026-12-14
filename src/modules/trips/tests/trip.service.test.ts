import { describe, expect, it, vi } from 'vitest';
import { TripEventPublisher } from '../../../patterns/observers/trip-events';
import { ITripRepository } from '../trip.repository';
import { TripService } from '../trip.service';
import { makeTrip } from './helpers';

function setup() {
  const repo = { create: vi.fn(), findAllByUser: vi.fn(), findOwned: vi.fn(), update: vi.fn(), delete: vi.fn() };
  const events = { tripCreated: vi.fn() };
  const service = new TripService(repo as unknown as ITripRepository, events as unknown as TripEventPublisher);
  return { repo, events, service };
}

describe('TripService', () => {
  it('publishes an event when a trip is created', async () => {
    const { repo, events, service } = setup();
    const trip = makeTrip();
    repo.create.mockResolvedValue(trip);

    const result = await service.create(1, trip);

    expect(result).toEqual(trip);
    expect(events.tripCreated).toHaveBeenCalledWith(trip);
  });

  it('throws 404 for a trip that does not exist or belongs to someone else', async () => {
    const { repo, service } = setup();
    repo.findOwned.mockResolvedValue(null);

    await expect(service.getOwned(99, 1)).rejects.toMatchObject({ status: 404 });
  });

  it('rejects an update when endDate is before startDate', async () => {
    const { repo, service } = setup();
    repo.findOwned.mockResolvedValue(makeTrip());

    await expect(service.update(1, 1, { endDate: '2026-12-10' })).rejects.toMatchObject({ status: 400 });
    expect(repo.update).not.toHaveBeenCalled();
  });

  it('passes a valid update to the repository', async () => {
    const { repo, service } = setup();
    repo.findOwned.mockResolvedValue(makeTrip());
    repo.update.mockResolvedValue(makeTrip({ title: 'New title' }));

    const result = await service.update(1, 1, { title: 'New title' });

    expect(repo.update).toHaveBeenCalledWith(1, { title: 'New title' });
    expect(result?.title).toBe('New title');
  });

  it('does not delete a trip that is not found', async () => {
    const { repo, service } = setup();
    repo.findOwned.mockResolvedValue(null);

    await expect(service.delete(1, 1)).rejects.toMatchObject({ status: 404 });
    expect(repo.delete).not.toHaveBeenCalled();
  });

  it('deletes an owned trip', async () => {
    const { repo, service } = setup();
    repo.findOwned.mockResolvedValue(makeTrip());

    await service.delete(1, 1);

    expect(repo.delete).toHaveBeenCalledWith(1);
  });
});