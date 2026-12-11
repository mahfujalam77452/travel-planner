import { DESTINATIONS, findDestination } from '../../config/destinations';
import { AppError } from '../../utils/app-error';
import { TripService } from '../trips/trip.service';
import { DestinationRepository } from './destination.repository';

export class DestinationService {
  constructor(private repo: DestinationRepository, private trips: TripService) {}

  listAvailable() {
    return DESTINATIONS;
  }
  async add(tripId: number, userId: number, name: string) {
    await this.trips.getOwned(tripId, userId);
    const destination = findDestination(name);
    if (!destination) {
      const options = DESTINATIONS.map((d) => d.name).join(', ');
      throw new AppError(400, `Unknown destination. Choose one of: ${options}`);
    }
    await this.repo.add(tripId, destination.key); // duplicate হলে 409
    return destination;
  }
  async list(tripId: number, userId: number) {
    await this.trips.getOwned(tripId, userId);
    const rows = await this.repo.findByTrip(tripId);
    return rows.map((row) => findDestination(row.destinationKey));
  }
}