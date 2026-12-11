import { AppError } from '../../utils/app-error';
import { TripService } from '../trips/trip.service';
import { ItineraryData, ItineraryRepository } from './itinerary.repository';

export class ItineraryService {
  constructor(private repo: ItineraryRepository, private trips: TripService) {}

  async add(tripId: number, userId: number, data: ItineraryData) {
    const trip = await this.trips.getOwned(tripId, userId);
    // Business rule: dayNumber trip এর মোট দিনের বেশি হতে পারবে না
    const totalDays = (Date.parse(trip.endDate) - Date.parse(trip.startDate)) / 86_400_000 + 1;
    if (data.dayNumber > totalDays) throw new AppError(400, `This trip has only ${totalDays} day(s)`);
    return this.repo.create(tripId, data);
  }
  async list(tripId: number, userId: number) {
    await this.trips.getOwned(tripId, userId);
    return this.repo.findByTrip(tripId);
  }
}