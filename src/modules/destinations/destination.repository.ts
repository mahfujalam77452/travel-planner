import { TripDestination } from '../../models';

export class DestinationRepository {
  async add(tripId: number, destinationKey: string) {
    return (await TripDestination.create({ tripId, destinationKey })).toJSON();
  }
  async findByTrip(tripId: number) {
    return (await TripDestination.findAll({ where: { tripId } })).map((row) => row.toJSON());
  }
}