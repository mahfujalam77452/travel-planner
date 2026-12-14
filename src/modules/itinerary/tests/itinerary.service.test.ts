import { describe, expect, it, vi } from 'vitest';
import { TripService } from '../../trips/trip.service';
import { makeTrip } from '../../trips/tests/helpers';
import { ItineraryRepository } from '../itinerary.repository';
import { ItineraryService } from '../itinerary.service';

function setup() {
  const repo = { create: vi.fn().mockResolvedValue({ id: 1 }), findByTrip: vi.fn() };
  const trips = { getOwned: vi.fn().mockResolvedValue(makeTrip()) }; // 5-day trip
  const service = new ItineraryService(repo as unknown as ItineraryRepository, trips as unknown as TripService);
  return { repo, service };
}

const activity = { activity: 'Beach visit', estimatedCost: 500 };

describe('ItineraryService', () => {
  it('adds an activity on the last day of the trip', async () => {
    const { repo, service } = setup();

    await service.add(1, 1, { ...activity, dayNumber: 5 });

    expect(repo.create).toHaveBeenCalledWith(1, { ...activity, dayNumber: 5 });
  });

  it('rejects a dayNumber beyond the length of the trip', async () => {
    const { repo, service } = setup();

    await expect(service.add(1, 1, { ...activity, dayNumber: 6 })).rejects.toMatchObject({
      status: 400,
      message: 'This trip has only 5 day(s)',
    });
    expect(repo.create).not.toHaveBeenCalled();
  });
});