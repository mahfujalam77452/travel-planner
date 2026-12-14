import { z, ZodTypeAny } from 'zod';
import { ExpenseData } from '../../modules/expenses/expense.repository';

export type ExpenseInput = Omit<ExpenseData, 'details'> & { details?: Record<string, unknown> };

// common parts of all expense
export abstract class TravelExpense {
  protected abstract detailsSchema: ZodTypeAny;

  constructor(protected input: ExpenseInput) {}

  toData(): ExpenseData {
    const { details } = z
      .object({ details: this.detailsSchema })
      .parse({ details: this.input.details ?? {} });
    return { ...this.input, details: details as object, };
  }
}

export class AccommodationExpense extends TravelExpense {
  protected detailsSchema = z.object({ nights: z.number().int().positive() });
}

export class TransportExpense extends TravelExpense {
  protected detailsSchema = z.object({ from: z.string().min(2), to: z.string().min(2) });
}

export class FoodExpense extends TravelExpense {
  protected detailsSchema = z.object({ mealType: z.enum(['breakfast', 'lunch', 'dinner', 'snack']).optional() });
}

export class ActivityExpense extends TravelExpense {
  protected detailsSchema = z.object({ location: z.string().min(2).optional() });
}