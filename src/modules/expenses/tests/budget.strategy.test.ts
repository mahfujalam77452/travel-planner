import { describe, expect, it } from 'vitest';
import { budgetStrategies } from '../strategies/budget.strategy';

const context = { budget: 10000, travelers: 4, days: 5 };

describe('Budget strategies', () => {
  it('fixed: the budget is the total budget', () => {
    expect(budgetStrategies.fixed.totalBudget(context)).toBe(10000);
    expect(budgetStrategies.fixed.breakdown(context, 8000)).toEqual({});
  });

  it('per_person: budget x travelers', () => {
    expect(budgetStrategies.per_person.totalBudget(context)).toBe(40000);
    expect(budgetStrategies.per_person.breakdown(context, 8000)).toEqual({
      budgetPerPerson: 10000,
      actualPerPerson: 2000,
    });
  });

  it('daily: budget x days', () => {
    expect(budgetStrategies.daily.totalBudget(context)).toBe(50000);
    expect(budgetStrategies.daily.breakdown(context, 10000)).toEqual({
      budgetPerDay: 10000,
      averageSpentPerDay: 2000,
    });
  });
});