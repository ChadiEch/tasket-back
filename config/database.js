const { Sequelize } = require('sequelize');
require('dotenv').config();

let sequelize;

if (process.env.NODE_ENV === 'production') {
  // In production, try DATABASE_URL first (for Railway, Heroku, etc.)
  if (process.env.DATABASE_URL) {
    console.log('Using DATABASE_URL for PostgreSQL connection');
    sequelize = new Sequelize(process.env.DATABASE_URL, {
      dialect: 'postgres',
      protocol: 'postgres',
      logging: false,
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: false
        }
      }
    });
  } else if (process.env.DB_NAME && process.env.DB_USER && process.env.DB_PASSWORD) {
    // Fallback to individual environment variables if DATABASE_URL is not provided
    console.log('Using individual DB environment variables for PostgreSQL connection');
    sequelize = new Sequelize(
      process.env.DB_NAME,
      process.env.DB_USER,
      process.env.DB_PASSWORD,
      {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 5432,
        dialect: 'postgres',
        logging: false,
        pool: {
          max: 5,
          min: 0,
          acquire: 30000,
          idle: 10000
        }
      }
    );
  } else {
    // For production environments like Railway, we should not fall back to SQLite
    // as it causes compatibility issues. Instead, we should throw an error
    // indicating that database configuration is required.
    console.error('❌ No database configuration found in production environment!');
    console.error('Please ensure DATABASE_URL or DB_NAME/DB_USER/DB_PASSWORD environment variables are set.');
    process.exit(1);
  }
} else if (process.env.DB_NAME && process.env.DB_USER && process.env.DB_PASSWORD) {
  // PostgreSQL configuration for development
  console.log('Using PostgreSQL for development');
  sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      dialect: 'postgres',
      logging: process.env.NODE_ENV === 'development' ? console.log : false,
      pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
      }
    }
  );
} else {
  // SQLite fallback for development only
  console.log('Using SQLite for development (fallback)');
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: process.env.NODE_ENV === 'development' ? console.log : false
  });
}

module.exports = sequelize;