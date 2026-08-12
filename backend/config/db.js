const { Sequelize } = require('sequelize');
const mysql = require('mysql2/promise');

const host = process.env.DB_HOST || '127.0.0.1';
const port = parseInt(process.env.DB_PORT || '3306', 10);
const user = process.env.DB_USER || 'root';
const password = process.env.DB_PASSWORD || '';
const database = process.env.DB_NAME || 'weather_db';

let sequelize;
let isConnected = false;

// Create database if missing, then connect with Sequelize
const connectDB = async () => {
  try {
    // Step 1: Ensure MySQL database exists
    const connection = await mysql.createConnection({ host, port, user, password });
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);
    await connection.end();

    // Step 2: Initialize Sequelize instance
    sequelize = new Sequelize(database, user, password, {
      host,
      port,
      dialect: 'mysql',
      logging: false, // Set to console.log for SQL debug
      pool: {
        max: 10,
        min: 0,
        acquire: 30000,
        idle: 10000
      }
    });

    await sequelize.authenticate();
    isConnected = true;
    console.log(`[MySQL Connected]: Connected to database '${database}' on ${host}:${port}`);
  } catch (error) {
    console.warn(`[MySQL Warning]: Connection failed (${error.message}). Operating with in-memory fallback.`);
    isConnected = false;
    // Fallback dummy sequelize object
    sequelize = new Sequelize('sqlite::memory:', { logging: false });
  }
};

const getSequelize = () => sequelize;
const getDBStatus = () => isConnected;

module.exports = { connectDB, getSequelize, getDBStatus };
