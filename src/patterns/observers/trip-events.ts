import { TripRecord } from '../../modules/trips/trip.repository';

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
      if (result.status === 'rejected') console.error('Trip observer failed:', result.reason);
    }
  }
}