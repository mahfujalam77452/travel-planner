import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class TripDestination extends Model<InferAttributes<TripDestination>, InferCreationAttributes<TripDestination>> {
  declare id: CreationOptional<number>;
  declare tripId: number;
  declare destinationKey: string;
}

TripDestination.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    tripId: { type: DataTypes.INTEGER, allowNull: false },
    destinationKey: { type: DataTypes.STRING, allowNull: false },
  },
  { sequelize, tableName: 'trip_destinations', indexes: [{ unique: true, fields: ['tripId', 'destinationKey'] }] },
);