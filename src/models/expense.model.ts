import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Expense extends Model<InferAttributes<Expense>, InferCreationAttributes<Expense>> {
  declare id: CreationOptional<number>;
  declare tripId: number;
  declare category: 'accommodation' | 'transport' | 'food' | 'activity';
  declare title: string;
  declare amount: number;
  declare spentOn: string;
  declare details: CreationOptional<object | null>;
}

Expense.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    tripId: { type: DataTypes.INTEGER, allowNull: false },
    category: { type: DataTypes.ENUM('accommodation', 'transport', 'food', 'activity'), allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      get() { return Number(this.getDataValue('amount')); },
    },
    spentOn: { type: DataTypes.DATEONLY, allowNull: false },
    details: { type: DataTypes.JSONB, allowNull: true },
  },
  { sequelize, tableName: 'expenses' },
);