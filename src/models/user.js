const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const unixNow = () => Math.floor(Date.now() / 1000);

const User = sequelize.define(
  'User',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    first_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    last_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    age: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    created_at: {
      type: DataTypes.BIGINT,
      allowNull: false,
      defaultValue: unixNow,
    },
    updated_at: {
      type: DataTypes.BIGINT,
      allowNull: false,
      defaultValue: unixNow,
    },
  },
  {
    tableName: 'users',
    timestamps: false,
  }
);

module.exports = User;
