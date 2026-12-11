import { User } from './user.model';
import { Trip } from './trip.model';

User.hasMany(Trip, { foreignKey: 'userId', onDelete: 'CASCADE' });
Trip.belongsTo(User, { foreignKey: 'userId' });

export { User, Trip };