import { describe, expect, it, vi } from 'vitest';
import { TripService } from '../../trips/trip.service';
import { makeTrip } from '../../trips/tests/helpers';
import { DestinationRepository } from '../destination.repository';
import { DestinationService } from '../destination.service';

function setup() {
  const repo = { add: vi.fn().mockResolvedValue({}), findByTrip: vi.fn() };
  const trips = { getOwned: vi.fn().mockResolvedValue(makeTrip()) };
  const service = new DestinationService(repo as unknown as DestinationRepository, trips as unknown as TripService);
  return { repo, service };
}

describe('DestinationService', () => {
  it('lists the 10 predefined destinations', () => {
    expect(setup().service.listAvailable()).toHaveLength(10);
  });

  it('rejects a destination outside the predefined list', async () => {
    const { repo, service } = setup();

    await expect(service.add(1, 1, 'Paris')).rejects.toMatchObject({ status: 400 });
    expect(repo.add).not.toHaveBeenCalled();
  });

  it('matches names case-insensitively and stores the key', async () => {
    const { repo, service } = setup();

    const result = await service.add(1, 1, 'JAFLONG');

    expect(repo.add).toHaveBeenCalledWith(1, 'jaflong');
    expect(result.name).toBe('Jaflong');
  });

  it('returns destination details for the keys stored on a trip', async () => {
    const { repo, service } = setup();
    repo.findByTrip.mockResolvedValue([{ destinationKey: 'sajek' }]);

    const result = await service.list(1, 1);

    expect(result[0]?.name).toBe('Sajek Valley');
  });
});