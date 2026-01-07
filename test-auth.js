const axios = require('axios');

// Test script to verify authentication endpoints
async function testAuth() {
  const API_BASE_URL = 'http://localhost:5000/api';
  
  console.log('🚀 Testing Healthcare Platform Authentication...\n');
  
  try {
    // Test 1: Health check
    console.log('1. Testing backend health...');
    const healthResponse = await axios.get(`http://localhost:5000/health`);
    console.log('✅ Backend is healthy:', healthResponse.data.message);
    
    // Test 2: Registration
    console.log('\n2. Testing user registration...');
    const userData = {
      firstName: 'Test',
      lastName: 'User',
      email: `testuser${Date.now()}@example.com`,
      password: 'password123',
      phone: `123456${Date.now().toString().slice(-4)}`,
      role: 'patient',
      gender: 'male',
      dateOfBirth: '1990-01-01'
    };
    
    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    console.log('✅ Registration successful:', registerResponse.data.message);
    console.log('   User ID:', registerResponse.data.data.user.id);
    console.log('   Token received:', !!registerResponse.data.data.token);
    
    // Test 3: Login
    console.log('\n3. Testing user login...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });
    console.log('✅ Login successful:', loginResponse.data.message);
    console.log('   User role:', loginResponse.data.data.user.role);
    
    // Test 4: Token verification
    console.log('\n4. Testing token verification...');
    const token = loginResponse.data.data.token;
    const verifyResponse = await axios.get(`${API_BASE_URL}/auth/verify`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    console.log('✅ Token verification successful:', verifyResponse.data.message);
    
    console.log('\n🎉 All authentication tests passed! Frontend should be able to connect properly.');
    console.log('💡 If the frontend still has issues, the problem is in the React app configuration.');
    
  } catch (error) {
    console.error('❌ Test failed:');
    if (error.response) {
      console.error('   Status:', error.response.status);
      console.error('   Message:', error.response.data?.message || error.response.statusText);
      console.error('   Errors:', error.response.data?.errors);
    } else if (error.request) {
      console.error('   Network error - backend may not be running');
    } else {
      console.error('   Error:', error.message);
    }
    process.exit(1);
  }
}

testAuth();
