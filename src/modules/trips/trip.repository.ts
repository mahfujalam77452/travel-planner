import { Trip } from '../../models';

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
  async update(id: number, data: Partial<TripData>) {
    const trip = await Trip.findByPk(id);
    return trip ? (await trip.update(data)).toJSON() : null;
  }
  async delete(id: number) {
    await Trip.destroy({ where: { id } });
  }
}