import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class ItineraryItem extends Model<InferAttributes<ItineraryItem>, InferCreationAttributes<ItineraryItem>> {
  declare id: CreationOptional<number>;
  declare tripId: number;
  declare dayNumber: number;
  declare activity: string;
  declare estimatedCost: number;
}

ItineraryItem.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    tripId: { type: DataTypes.INTEGER, allowNull: false },
    dayNumber: { type: DataTypes.INTEGER, allowNull: false },
    activity: { type: DataTypes.STRING, allowNull: false },
    estimatedCost: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      get() { return Number(this.getDataValue('estimatedCost')); },
    },
  },
  { sequelize, tableName: 'itinerary_items' },
);