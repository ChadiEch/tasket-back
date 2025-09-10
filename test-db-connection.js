/**
 * Database Connection Test Script
 * 
 * This script tests the database connection configuration
 * to help diagnose connection issues.
 */

require('dotenv').config();
const sequelize = require('./config/database');

async function testConnection() {
  console.log('🔍 Testing database connection...');
  console.log('📊 Environment:', process.env.NODE_ENV || 'development');
  
  try {
    // Log configuration details (without sensitive info)
    const config = sequelize.config;
    console.log('💾 Dialect:', sequelize.getDialect());
    
    if (sequelize.getDialect() === 'postgres') {
      console.log('💾 Host:', config.host || 'from DATABASE_URL');
      console.log('💾 Port:', config.port || 'from DATABASE_URL');
      console.log('💾 Database:', config.database || 'from DATABASE_URL');
    } else if (sequelize.getDialect() === 'sqlite') {
      console.log('💾 Storage:', config.storage);
    }
    
    // Test connection
    await sequelize.authenticate();
    console.log('✅ Connection successful!');
    
    // Test basic query
    const result = await sequelize.query('SELECT 1 as test', { type: sequelize.QueryTypes.SELECT });
    console.log('✅ Query test successful:', result);
    
    // Close connection
    await sequelize.close();
    console.log('🔒 Connection closed.');
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.error('Error details:', {
      code: error.original?.code,
      errno: error.original?.errno,
      syscall: error.original?.syscall,
      address: error.original?.address,
      port: error.original?.port
    });
    
    // Close connection if it was opened
    try {
      await sequelize.close();
    } catch (closeError) {
      console.error('Error closing connection:', closeError.message);
    }
    
    process.exit(1);
  }
}

// Run the test
testConnection();