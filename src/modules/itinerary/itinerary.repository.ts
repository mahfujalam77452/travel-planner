import { ItineraryItem } from '../../models';

export interface ItineraryData { dayNumber: number; activity: string; estimatedCost: number }

export class ItineraryRepository {
  async create(tripId: number, data: ItineraryData) {
    return (await ItineraryItem.create({ ...data, tripId })).toJSON();
  }
  async findByTrip(tripId: number) {
    const items = await ItineraryItem.findAll({ where: { tripId }, order: [['dayNumber', 'ASC'], ['id', 'ASC']] });
    return items.map((item) => item.toJSON());
  }
}