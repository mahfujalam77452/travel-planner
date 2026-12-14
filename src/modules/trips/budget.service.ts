import { ExpenseRepository } from '../expenses/expense.repository';
import { budgetStrategies } from '../expenses/strategies/budget.strategy';
import { ItineraryRepository } from '../itinerary/itinerary.repository';
import { TripService } from './trip.service';

const round = (n: number) => Math.round(n * 100) / 100;

export class BudgetService {
  constructor(
    private trips: TripService,
    private itinerary: ItineraryRepository,
    private expenses: ExpenseRepository,
  ) {}

  async getSummary(tripId: number, userId: number) {
    const trip = await this.trips.getOwned(tripId, userId);
    const items = await this.itinerary.findByTrip(tripId);
    const expenses = await this.expenses.findByTrip(tripId);

    const days = (Date.parse(trip.endDate) - Date.parse(trip.startDate)) / 86_400_000 + 1;
    const context = { budget: trip.budget, travelers: trip.travelers, days };
    const strategy = budgetStrategies[trip.budgetType];

    const totalBudget = strategy.totalBudget(context);
    const estimated = round(items.reduce((sum, i) => sum + i.estimatedCost, 0));
    const actual = round(expenses.reduce((sum, e) => sum + e.amount, 0));

    return {
      tripId,
      budgetType: trip.budgetType,
      totalBudget,
      totalEstimatedExpense: estimated,
      actualExpense: actual,
      remainingBudget: round(totalBudget - actual),
      utilizationPercentage: round((actual / totalBudget) * 100),
      ...strategy.breakdown(context, actual),
    };
  }
}