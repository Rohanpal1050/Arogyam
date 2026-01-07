const mongoose = require('mongoose');
require('dotenv').config({ path: './backend/.env' });

async function checkMongoDBConnection() {
  console.log('🔍 Checking MongoDB Connection...');
  
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/healthcare_platform';
    console.log(`Attempting to connect to MongoDB at: ${mongoURI}`);
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ MongoDB Connection Successful!');
    console.log(`Connected to: ${mongoose.connection.host}:${mongoose.connection.port}/${mongoose.connection.name}`);
    
    // Check if we can perform a simple operation
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('\nAvailable collections:');
    if (collections.length === 0) {
      console.log('No collections found. This might be a new database.');
    } else {
      collections.forEach(collection => {
        console.log(` - ${collection.name}`);
      });
    }
    
    console.log('\n🌟 MongoDB is properly configured and working!');
  } catch (error) {
    console.error('\n❌ MongoDB Connection Failed:');
    console.error(`   Error: ${error.message}`);
    
    console.log('\n🔧 Troubleshooting tips:');
    console.log('1. Ensure MongoDB is installed and running');
    console.log('   - For local MongoDB: Run "mongod" in a separate terminal');
    console.log('   - For MongoDB Atlas: Check your internet connection');
    console.log('2. Verify your connection string in backend/.env');
    console.log('3. Check if MongoDB port (default: 27017) is accessible');
    console.log('4. For MongoDB Atlas, ensure your IP is whitelisted');
    
    process.exit(1);
  } finally {
    // Close the connection
    await mongoose.connection.close();
    console.log('Connection closed.');
  }
}

// Run the check
checkMongoDBConnection();