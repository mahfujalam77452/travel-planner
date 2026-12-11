
import { User } from './user.model';
import { Trip } from './trip.model';
import { TripDestination } from './trip-destination.model';
import { ItineraryItem } from './itinerary-item.model';
import { Expense } from './expense.model';

// User - Trip
User.hasMany(Trip, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

Trip.belongsTo(User, {
  foreignKey: 'userId',
});

// Trip - TripDestination
Trip.hasMany(TripDestination, {
  foreignKey: 'tripId',
  onDelete: 'CASCADE',
});

// Trip - ItineraryItem
Trip.hasMany(ItineraryItem, {
  foreignKey: 'tripId',
  onDelete: 'CASCADE',
});

// Trip - Expense
Trip.hasMany(Expense, {
  foreignKey: 'tripId',
  onDelete: 'CASCADE',
});

export { User, Trip, TripDestination, ItineraryItem, Expense };
