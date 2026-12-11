import { Expense } from '../../models';

export interface ExpenseData {
  category: 'accommodation' | 'transport' | 'food' | 'activity';
  title: string;
  amount: number;
  spentOn: string;
  details?: object | null;
}

export class ExpenseRepository {
  async create(tripId: number, data: ExpenseData) {
    return (await Expense.create({ ...data, tripId })).toJSON();
  }
  async findByTrip(tripId: number) {
    const rows = await Expense.findAll({ where: { tripId }, order: [['spentOn', 'ASC']] });
    return rows.map((row) => row.toJSON());
  }
}