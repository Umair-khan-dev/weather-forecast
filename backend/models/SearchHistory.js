const { DataTypes } = require('sequelize');
const { getSequelize } = require('../config/db');

const SearchHistory = () => {
  const sequelize = getSequelize();
  return sequelize.define('SearchHistory', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    query: {
      type: DataTypes.STRING,
      allowNull: false
    },
    cityName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    country: {
      type: DataTypes.STRING,
      allowNull: true
    },
    latitude: {
      type: DataTypes.DOUBLE,
      allowNull: false
    },
    longitude: {
      type: DataTypes.DOUBLE,
      allowNull: false
    },
    searchedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'search_histories',
    timestamps: false
  });
};

module.exports = SearchHistory;
