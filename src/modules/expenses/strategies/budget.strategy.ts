export interface BudgetContext { budget: number; travelers: number; days: number }

export interface BudgetStrategy {
  totalBudget(context: BudgetContext): number;
  breakdown(context: BudgetContext, actual: number): Record<string, number>;
}

const round = (n: number) => Math.round(n * 100) / 100;

class FixedBudget implements BudgetStrategy {
  totalBudget({ budget }: BudgetContext) {
    return budget;
  }
  breakdown() {
    return {};
  }
}

class PerPersonBudget implements BudgetStrategy {
  totalBudget({ budget, travelers }: BudgetContext) {
    return budget * travelers;
  }
  breakdown({ budget, travelers }: BudgetContext, actual: number) {
    return { budgetPerPerson: budget, actualPerPerson: round(actual / travelers) };
  }
}

class DailyBudget implements BudgetStrategy {
  totalBudget({ budget, days }: BudgetContext) {
    return budget * days;
  }
  breakdown({ budget, days }: BudgetContext, actual: number) {
    return { budgetPerDay: budget, averageSpentPerDay: round(actual / days) };
  }
}

export const budgetStrategies: Record<'fixed' | 'per_person' | 'daily', BudgetStrategy> = {
  fixed: new FixedBudget(),
  per_person: new PerPersonBudget(),
  daily: new DailyBudget(),
};