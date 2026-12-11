import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Trip extends Model<InferAttributes<Trip>, InferCreationAttributes<Trip>> {
  declare id: CreationOptional<number>;
  declare userId: number;
  declare title: string;
  declare startDate: string;
  declare endDate: string;
  declare budget: number;
  declare budgetType: CreationOptional<'fixed' | 'per_person' | 'daily'>;
  declare travelers: CreationOptional<number>;
}

Trip.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    startDate: { type: DataTypes.DATEONLY, allowNull: false },
    endDate: { type: DataTypes.DATEONLY, allowNull: false },
    budget: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      // string -> number
      get() { return Number(this.getDataValue('budget')); },
    },
    budgetType: { type: DataTypes.ENUM('fixed', 'per_person', 'daily'), allowNull: false, defaultValue: 'fixed' },
    travelers: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
  },
  { sequelize, tableName: 'trips' },
);