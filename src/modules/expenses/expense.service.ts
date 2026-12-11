import { TripService } from '../trips/trip.service';
import { ExpenseData, ExpenseRepository } from './expense.repository';

export class ExpenseService {
  constructor(private repo: ExpenseRepository, private trips: TripService) {}

  async add(tripId: number, userId: number, data: ExpenseData) {
    await this.trips.getOwned(tripId, userId);
    return this.repo.create(tripId, data); // Phase 3: এখানে Simple Factory বসবে
  }
  async list(tripId: number, userId: number) {
    await this.trips.getOwned(tripId, userId);
    return this.repo.findByTrip(tripId);
  }
}