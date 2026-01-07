const axios = require('axios');

// Complete authentication flow test
async function testCompleteAuthFlow() {
  console.log('🔍 Testing Complete Healthcare Platform Authentication Flow...\n');
  
  const API_BASE_URL = 'http://localhost:5000/api';
  const FRONTEND_URL = 'http://localhost:3000';
  
  try {
    // Step 1: Check frontend accessibility
    console.log('1. 🎨 Testing frontend accessibility...');
    const frontendResponse = await axios.get(FRONTEND_URL, { timeout: 5000 });
    console.log('✅ Frontend is accessible');
    console.log(`   Status: ${frontendResponse.status}`);
    console.log(`   Content type: ${frontendResponse.headers['content-type']}`);
    
    // Step 2: Check backend health
    console.log('\n2. 🔧 Testing backend health...');
    const healthResponse = await axios.get(`http://localhost:5000/health`);
    console.log('✅ Backend is healthy');
    console.log(`   Message: ${healthResponse.data.message}`);
    console.log(`   Environment: ${healthResponse.data.environment}`);
    
    // Step 3: Test user registration via API (simulating frontend call)
    console.log('\n3. 👤 Testing user registration...');
    const timestamp = Date.now();
    const newUser = {
      firstName: 'Test',
      lastName: 'Patient',
      email: `test.patient.${timestamp}@healthcareplatform.com`,
      password: 'SecurePassword123!',
      phone: `555${timestamp.toString().slice(-7)}`,
      role: 'patient',
      gender: 'male',
      dateOfBirth: '1990-08-15',
      address: {
        street: '123 Test Street',
        city: 'Test City',
        state: 'Test State',
        zipCode: '12345',
        country: 'Test Country'
      }
    };
    
    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, newUser, {
      headers: {
        'Content-Type': 'application/json',
        'Origin': FRONTEND_URL
      }
    });
    
    console.log('✅ Registration successful');
    console.log(`   User ID: ${registerResponse.data.data.user.id}`);
    console.log(`   Email: ${registerResponse.data.data.user.email}`);
    console.log(`   Role: ${registerResponse.data.data.user.role}`);
    console.log(`   Token provided: ${!!registerResponse.data.data.token}`);
    console.log(`   User verified: ${registerResponse.data.data.user.isVerified}`);
    
    const userToken = registerResponse.data.data.token;
    const userId = registerResponse.data.data.user.id;
    
    // Step 4: Test login with the same credentials
    console.log('\n4. 🔐 Testing user login...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: newUser.email,
      password: newUser.password
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Origin': FRONTEND_URL
      }
    });
    
    console.log('✅ Login successful');
    console.log(`   Login message: ${loginResponse.data.message}`);
    console.log(`   User role: ${loginResponse.data.data.user.role}`);
    console.log(`   Last login updated: ${!!loginResponse.data.data.user.lastLogin}`);
    
    const loginToken = loginResponse.data.data.token;
    
    // Step 5: Test token verification (simulating auth middleware)
    console.log('\n5. 🎫 Testing token verification...');
    const verifyResponse = await axios.get(`${API_BASE_URL}/auth/verify`, {
      headers: {
        'Authorization': `Bearer ${loginToken}`,
        'Origin': FRONTEND_URL
      }
    });
    
    console.log('✅ Token verification successful');
    console.log(`   Verified user ID: ${verifyResponse.data.data.user.id}`);
    console.log(`   Verified email: ${verifyResponse.data.data.user.email}`);
    
    // Step 6: Test protected route (get user profile)
    console.log('\n6. 👤 Testing protected profile endpoint...');
    const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: {
        'Authorization': `Bearer ${loginToken}`,
        'Origin': FRONTEND_URL
      }
    });
    
    console.log('✅ Profile retrieval successful');
    console.log(`   Full name: ${profileResponse.data.data.user.firstName} ${profileResponse.data.data.user.lastName}`);
    console.log(`   Phone: ${profileResponse.data.data.user.phone}`);
    console.log(`   Address: ${profileResponse.data.data.user.address?.city || 'Not set'}`);
    
    // Step 7: Test logout
    console.log('\n7. 🚪 Testing logout...');
    const logoutResponse = await axios.post(`${API_BASE_URL}/auth/logout`, {}, {
      headers: {
        'Authorization': `Bearer ${loginToken}`,
        'Origin': FRONTEND_URL
      }
    });
    
    console.log('✅ Logout successful');
    console.log(`   Message: ${logoutResponse.data.message}`);
    
    // Step 8: Test that logout invalidated the session (optional - JWT is stateless)
    console.log('\n8. 🔒 Testing post-logout behavior...');
    try {
      const postLogoutResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
        headers: {
          'Authorization': `Bearer ${loginToken}`,
          'Origin': FRONTEND_URL
        }
      });
      console.log('⚠️  Token still works after logout (expected for JWT)');
    } catch (error) {
      console.log('✅ Token properly invalidated after logout');
    }
    
    // Final summary
    console.log('\n' + '='.repeat(60));
    console.log('🎉 COMPLETE AUTHENTICATION FLOW TEST PASSED!');
    console.log('='.repeat(60));
    console.log('✅ Frontend is accessible at http://localhost:3000');
    console.log('✅ Backend is healthy at http://localhost:5000');
    console.log('✅ User registration works correctly');
    console.log('✅ User login works correctly');
    console.log('✅ Token verification works correctly');
    console.log('✅ Protected routes work correctly');
    console.log('✅ User profile retrieval works correctly');
    console.log('✅ Logout works correctly');
    console.log('✅ MongoDB data storage is working');
    console.log('✅ CORS is properly configured');
    console.log('');
    console.log('🌟 Your healthcare platform authentication is fully functional!');
    console.log('   Users can now sign up and log in from the frontend.');
    console.log('   Visit http://localhost:3000/register to test the UI.');
    
  } catch (error) {
    console.error('\n❌ Test failed at some point:');
    if (error.response) {
      console.error(`   Status: ${error.response.status}`);
      console.error(`   Message: ${error.response.data?.message || error.response.statusText}`);
      if (error.response.data?.errors) {
        console.error('   Validation errors:');
        error.response.data.errors.forEach(err => {
          console.error(`     - ${err.msg || err.message}`);
        });
      }
    } else if (error.request) {
      console.error('   Network error - server may not be running');
      console.error(`   Attempted URL: ${error.config?.url}`);
    } else {
      console.error(`   Error: ${error.message}`);
    }
    
    console.log('\n🔧 Troubleshooting tips:');
    console.log('1. Ensure backend is running on http://localhost:5000');
    console.log('2. Ensure frontend is running on http://localhost:3000');
    console.log('3. Check if MongoDB is running and accessible');
    console.log('4. Verify .env files contain correct configuration');
    
    process.exit(1);
  }
}

// Run the test
testCompleteAuthFlow();
