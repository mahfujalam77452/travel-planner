import { TripRecord } from '../trip.repository';

export const makeTrip = (overrides: Partial<TripRecord> = {}): TripRecord => ({
  id: 1,
  userId: 1,
  title: "Cox's Bazar Tour",
  startDate: '2026-12-20',
  endDate: '2026-12-24', // 5 days in total
  budget: 20000,
  budgetType: 'fixed',
  travelers: 1,
  ...overrides,
});