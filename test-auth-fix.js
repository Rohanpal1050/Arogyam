const axios = require('axios');

// Test authentication system after fixes
async function testAuthSystem() {
  console.log('🔍 Testing Healthcare Platform Authentication System After Fixes...');
  
  const API_BASE_URL = 'http://localhost:5000/api';
  
  try {
    // Step 1: Check backend health
    console.log('\n1. 🔧 Testing backend health...');
    const healthResponse = await axios.get(`http://localhost:5000/health`);
    console.log('✅ Backend is healthy');
    console.log(`   Message: ${healthResponse.data.message}`);
    console.log(`   Environment: ${healthResponse.data.environment}`);
    
    // Step 2: Test user registration
    console.log('\n2. 👤 Testing user registration...');
    const timestamp = Date.now();
    const newUser = {
      firstName: 'Test',
      lastName: 'User',
      email: `test.user.${timestamp}@example.com`,
      password: 'Password123!',
      phone: `555${timestamp.toString().slice(-7)}`,
      role: 'patient',
      gender: 'male',
      dateOfBirth: '1990-01-01',
      address: {
        street: '123 Test St',
        city: 'Test City',
        state: 'Test State',
        zipCode: '12345',
        country: 'Test Country'
      }
    };
    
    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, newUser);
    console.log('✅ Registration successful');
    console.log(`   User ID: ${registerResponse.data.data.user.id}`);
    console.log(`   Email: ${registerResponse.data.data.user.email}`);
    console.log(`   Token provided: ${!!registerResponse.data.data.token}`);
    
    const userToken = registerResponse.data.data.token;
    
    // Step 3: Test login
    console.log('\n3. 🔐 Testing user login...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: newUser.email,
      password: newUser.password
    });
    
    console.log('✅ Login successful');
    console.log(`   Login message: ${loginResponse.data.message}`);
    console.log(`   Token provided: ${!!loginResponse.data.data.token}`);
    
    const loginToken = loginResponse.data.data.token;
    
    // Step 4: Test token verification
    console.log('\n4. 🔑 Testing token verification...');
    const verifyResponse = await axios.get(`${API_BASE_URL}/auth/verify`, {
      headers: {
        'Authorization': `Bearer ${loginToken}`
      }
    });
    
    console.log('✅ Token verification successful');
    console.log(`   User ID: ${verifyResponse.data.data.user.id}`);
    console.log(`   Role: ${verifyResponse.data.data.user.role}`);
    
    // Step 5: Test profile retrieval
    console.log('\n5. 👤 Testing profile retrieval...');
    const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: {
        'Authorization': `Bearer ${loginToken}`
      }
    });
    
    console.log('✅ Profile retrieval successful');
    console.log(`   First Name: ${profileResponse.data.data.user.firstName}`);
    console.log(`   Last Name: ${profileResponse.data.data.user.lastName}`);
    console.log(`   Email: ${profileResponse.data.data.user.email}`);
    
    // Step 6: Test logout
    console.log('\n6. 🚪 Testing logout...');
    const logoutResponse = await axios.post(`${API_BASE_URL}/auth/logout`, {}, {
      headers: {
        'Authorization': `Bearer ${loginToken}`
      }
    });
    
    console.log('✅ Logout successful');
    console.log(`   Message: ${logoutResponse.data.message}`);
    
    // Final summary
    console.log('\n' + '='.repeat(60));
    console.log('🎉 AUTHENTICATION SYSTEM TEST PASSED!');
    console.log('='.repeat(60));
    console.log('✅ Backend is healthy');
    console.log('✅ User registration works correctly');
    console.log('✅ User login works correctly');
    console.log('✅ Token verification works correctly');
    console.log('✅ Profile retrieval works correctly');
    console.log('✅ Logout works correctly');
    console.log('\n🌟 Your healthcare platform authentication is now fixed and working!');
    
  } catch (error) {
    console.error('\n❌ Test failed:');
    if (error.response) {
      console.error(`   Status: ${error.response.status}`);
      console.error(`   Message: ${error.response.data?.message || error.response.statusText}`);
      console.error(`   Data: ${JSON.stringify(error.response.data, null, 2)}`);
    } else if (error.request) {
      console.error('   Network error - server may not be running');
      console.error(`   Attempted URL: ${error.config?.url}`);
    } else {
      console.error(`   Error: ${error.message}`);
    }
    
    console.log('\n🔧 Troubleshooting tips:');
    console.log('1. Ensure MongoDB is running (run "mongod" in a separate terminal)');
    console.log('2. Ensure backend server is running (cd backend && npm run dev)');
    console.log('3. Check backend logs for specific errors');
    console.log('4. Verify .env file has correct MongoDB connection string');
    
    process.exit(1);
  }
}

// Run the test
testAuthSystem();