import { ExpenseData } from '../../modules/expenses/expense.repository';
import {
  AccommodationExpense, ActivityExpense, ExpenseInput,
  FoodExpense, TransportExpense, TravelExpense,
} from './travel-expense';

const registry: Record<ExpenseData['category'], new (input: ExpenseInput) => TravelExpense> = {
  accommodation: AccommodationExpense,
  transport: TransportExpense,
  food: FoodExpense,
  activity: ActivityExpense,
};

export class ExpenseFactory {
  static create(input: ExpenseInput): TravelExpense {
    return new registry[input.category](input);
  }
}