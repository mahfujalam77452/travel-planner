import { AppError } from '../../utils/app-error';
import { ITripRepository, TripData } from './trip.repository';
import { TripEventPublisher } from '../../patterns/observers/trip-events';

export class TripService {
  constructor(private trips: ITripRepository, private events: TripEventPublisher) {}

  async create(userId: number, data: TripData) {
    if (data.endDate < data.startDate) {
      throw new AppError(400, 'endDate cannot be before startDate');
    }
    if (await this.trips.hasDateOverlap(userId, data.startDate, data.endDate)) {
      throw new AppError(409, 'Trip dates overlap with an existing trip');
    }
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
    const startDate = data.startDate ?? trip.startDate;
    const endDate = data.endDate ?? trip.endDate;
    if (endDate < startDate) {
      throw new AppError(400, 'endDate cannot be before startDate');
    }
    const datesChanged = startDate !== trip.startDate || endDate !== trip.endDate;
    if (datesChanged) {
      if (await this.trips.hasDateOverlap(userId, startDate, endDate, id)) {
        throw new AppError(409, 'Trip dates overlap with another trip');
      }
      if (await this.trips.hasOutOfRangeChildren(id, startDate, endDate)) {
        throw new AppError(400, 'Trip dates cannot exclude existing expenses or itinerary activities');
      }
    }
    return this.trips.update(id, data);
  }
  async delete(id: number, userId: number) {
    await this.getOwned(id, userId);
    await this.trips.delete(id);
  }
}