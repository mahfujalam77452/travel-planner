import { TripRecord } from '../../modules/trips/trip.repository';
import { logger } from '../../utils/logger';
export interface TripObserver {
  onTripCreated(trip: TripRecord): Promise<void>;
}

export class TripEventPublisher {
  private observers: TripObserver[] = [];

  subscribe(observer: TripObserver) {
    this.observers.push(observer);
  }

  async tripCreated(trip: TripRecord) {
    
    const results = await Promise.allSettled(this.observers.map((o) => o.onTripCreated(trip)));
    for (const result of results) {
      if (result.status === 'rejected') logger.error({ err: result.reason }, 'Trip observer failed');
    }
  }
}