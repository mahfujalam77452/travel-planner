import { AppError } from '../../utils/app-error';
import { ExpenseFactory } from '../../patterns/factories/expense.factory';
import { ExpenseInput } from '../../patterns/factories/travel-expense';
import { TripService } from '../trips/trip.service';
import { ExpenseRepository } from './expense.repository';

export class ExpenseService {
  constructor(private repo: ExpenseRepository, private trips: TripService) {}

  async add(tripId: number, userId: number, input: ExpenseInput) {
    const trip = await this.trips.getOwned(tripId, userId);
    if (input.spentOn < trip.startDate || input.spentOn > trip.endDate) {
      throw new AppError(400, 'Expense date must be within the trip dates');
    }
    const expense = ExpenseFactory.create(input);
    return this.repo.create(tripId, expense.toData());
  }
  async list(tripId: number, userId: number) {
    await this.trips.getOwned(tripId, userId);
    return this.repo.findByTrip(tripId);
  }
}