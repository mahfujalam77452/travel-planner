import { describe, expect, it, vi } from 'vitest';
import { ExpenseRepository } from '../../expenses/expense.repository';
import { ItineraryRepository } from '../../itinerary/itinerary.repository';
import { BudgetService } from '../budget.service';
import { TripService } from '../trip.service';
import { makeTrip } from './helpers';

function setup(trip = makeTrip(), estimated: number[] = [], spent: number[] = []) {
  const trips = { getOwned: vi.fn().mockResolvedValue(trip) };
  const itinerary = { findByTrip: vi.fn().mockResolvedValue(estimated.map((estimatedCost) => ({ estimatedCost }))) };
  const expenses = { findByTrip: vi.fn().mockResolvedValue(spent.map((amount) => ({ amount }))) };
  return new BudgetService(
    trips as unknown as TripService,
    itinerary as unknown as ItineraryRepository,
    expenses as unknown as ExpenseRepository,
  );
}

describe('BudgetService', () => {
  it('calculates the summary for a fixed budget', async () => {
    const service = setup(makeTrip({ budget: 20000 }), [3000, 500, 1000, 1500], [2500.5, 4000]);

    const summary = await service.getSummary(1, 1);

    expect(summary.totalBudget).toBe(20000);
    expect(summary.totalEstimatedExpense).toBe(6000);
    expect(summary.actualExpense).toBe(6500.5);
    expect(summary.remainingBudget).toBe(13499.5);
    expect(summary.utilizationPercentage).toBe(32.5);
  });

  it('adds per-person figures for the per_person strategy', async () => {
    const service = setup(makeTrip({ budget: 5000, budgetType: 'per_person', travelers: 3 }), [], [3000]);

    const summary = await service.getSummary(1, 1);

    expect(summary.totalBudget).toBe(15000);
    expect(summary.remainingBudget).toBe(12000);
    expect(summary.utilizationPercentage).toBe(20);
    expect(summary).toMatchObject({ budgetPerPerson: 5000, actualPerPerson: 1000 });
  });

  it('uses the number of trip days for the daily strategy', async () => {
    const service = setup(makeTrip({ budget: 2000, budgetType: 'daily' }), [], [5000]);

    const summary = await service.getSummary(1, 1);

    expect(summary.totalBudget).toBe(10000); // 2000 x 5 days
    expect(summary).toMatchObject({ budgetPerDay: 2000, averageSpentPerDay: 1000 });
  });
});