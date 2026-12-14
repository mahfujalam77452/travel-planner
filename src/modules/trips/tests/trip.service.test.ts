import { describe, expect, it, vi } from 'vitest';
import { TripEventPublisher } from '../../../patterns/observers/trip-events';
import { ITripRepository } from '../trip.repository';
import { TripService } from '../trip.service';
import { makeTrip } from './helpers';

function setup() {
  const repo = {
    create: vi.fn(),
    findAllByUser: vi.fn(),
    findOwned: vi.fn(),
    hasDateOverlap: vi.fn().mockResolvedValue(false),
    hasOutOfRangeChildren: vi.fn().mockResolvedValue(false),
    update: vi.fn(),
    delete: vi.fn(),
  };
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

  it('rejects a trip whose dates overlap another trip owned by the user', async () => {
    const { repo, service } = setup();
    repo.hasDateOverlap.mockResolvedValue(true);

    await expect(service.create(1, makeTrip())).rejects.toMatchObject({ status: 409 });
    expect(repo.create).not.toHaveBeenCalled();
  });

  it('rejects a trip whose end date is before its start date', async () => {
    const { repo, service } = setup();

    await expect(service.create(1, makeTrip({ startDate: '2026-12-24', endDate: '2026-12-20' })))
      .rejects.toMatchObject({ status: 400 });
    expect(repo.create).not.toHaveBeenCalled();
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

  it('rejects a date update that overlaps another trip', async () => {
    const { repo, service } = setup();
    repo.findOwned.mockResolvedValue(makeTrip());
    repo.hasDateOverlap.mockResolvedValue(true);

    await expect(service.update(1, 1, { startDate: '2026-12-21' })).rejects.toMatchObject({ status: 409 });
    expect(repo.hasDateOverlap).toHaveBeenCalledWith(1, '2026-12-21', '2026-12-24', 1);
    expect(repo.update).not.toHaveBeenCalled();
  });

  it('rejects date changes that would leave existing expenses or activities outside the trip', async () => {
    const { repo, service } = setup();
    repo.findOwned.mockResolvedValue(makeTrip());
    repo.hasOutOfRangeChildren.mockResolvedValue(true);

    await expect(service.update(1, 1, { endDate: '2026-12-22' })).rejects.toMatchObject({ status: 400 });
    expect(repo.update).not.toHaveBeenCalled();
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