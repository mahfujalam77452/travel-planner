import { AppError } from '../../utils/app-error';
import { ITripRepository, TripData } from './trip.repository';
import { TripEventPublisher } from '../../patterns/observers/trip-events';

export class TripService {
  constructor(private trips: ITripRepository, private events: TripEventPublisher) {}

  async create(userId: number, data: TripData) {
    const trip = await this.trips.create(userId, data);
    void this.events.tripCreated(trip); 
    return trip;
  }
  list(userId: number) {
    return this.trips.findAllByUser(userId);
  }
  async getOwned(id: number, userId: number) {
    const trip = await this.trips.findOwned(id, userId);
    if (!trip) throw new AppError(404, 'Trip not found');
    return trip;
  }
  async update(id: number, userId: number, data: Partial<TripData>) {
    const trip = await this.getOwned(id, userId);
    if ((data.endDate ?? trip.endDate) < (data.startDate ?? trip.startDate)) {
      throw new AppError(400, 'endDate cannot be before startDate');
    }
    return this.trips.update(id, data);
  }
  async delete(id: number, userId: number) {
    await this.getOwned(id, userId);
    await this.trips.delete(id);
  }
}