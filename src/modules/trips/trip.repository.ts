import { Op } from 'sequelize';
import { Expense, ItineraryItem, Trip } from '../../models';

export interface TripData {
  title: string;
  startDate: string;
  endDate: string;
  budget: number;
  budgetType?: 'fixed' | 'per_person' | 'daily';
  travelers?: number;
}
export type TripRecord = Required<TripData> & { id: number; userId: number };

export interface ITripRepository {
  create(userId: number, data: TripData): Promise<TripRecord>;
  findAllByUser(userId: number): Promise<TripRecord[]>;
  findOwned(id: number, userId: number): Promise<TripRecord | null>;
  hasDateOverlap(userId: number, startDate: string, endDate: string, excludeTripId?: number): Promise<boolean>;
  hasOutOfRangeChildren(id: number, startDate: string, endDate: string): Promise<boolean>;
  update(id: number, data: Partial<TripData>): Promise<TripRecord | null>;
  delete(id: number): Promise<void>;
}

export class TripRepository implements ITripRepository {
  async create(userId: number, data: TripData) {
    return (await Trip.create({ ...data, userId })).toJSON();
  }
  async findAllByUser(userId: number) {
    const trips = await Trip.findAll({ where: { userId }, order: [['startDate', 'ASC']] });
    return trips.map((trip) => trip.toJSON());
  }
  async findOwned(id: number, userId: number) {
    return (await Trip.findOne({ where: { id, userId } }))?.toJSON() ?? null;
  }
  async hasDateOverlap(userId: number, startDate: string, endDate: string, excludeTripId?: number) {
    const overlap = await Trip.findOne({
      attributes: ['id'],
      where: {
        userId,
        startDate: { [Op.lte]: endDate },
        endDate: { [Op.gte]: startDate },
        ...(excludeTripId === undefined ? {} : { id: { [Op.ne]: excludeTripId } }),
      },
    });
    return overlap !== null;
  }
  async hasOutOfRangeChildren(id: number, startDate: string, endDate: string) {
    const totalDays = (Date.parse(endDate) - Date.parse(startDate)) / 86_400_000 + 1;
    const [expense, itineraryItem] = await Promise.all([
      Expense.findOne({
        attributes: ['id'],
        where: {
          tripId: id,
          [Op.or]: [
            { spentOn: { [Op.lt]: startDate } },
            { spentOn: { [Op.gt]: endDate } },
          ],
        },
      }),
      ItineraryItem.findOne({
        attributes: ['id'],
        where: { tripId: id, dayNumber: { [Op.gt]: totalDays } },
      }),
    ]);
    return expense !== null || itineraryItem !== null;
  }
  async update(id: number, data: Partial<TripData>) {
    const trip = await Trip.findByPk(id);
    return trip ? (await trip.update(data)).toJSON() : null;
  }
  async delete(id: number) {
    await Trip.destroy({ where: { id } });
  }
}