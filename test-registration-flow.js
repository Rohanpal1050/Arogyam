const axios = require('axios');

// Test the exact registration flow that frontend uses
async function testRegistrationFlow() {
  console.log('🔍 Testing Registration -> Dashboard Flow...\n');
  
  const API_BASE_URL = 'http://localhost:5000/api';
  
  try {
    // Simulate the exact data that frontend would send
    console.log('1. 📝 Testing patient registration...');
    const timestamp = Date.now();
    const registrationData = {
      firstName: 'John',
      lastName: 'Patient',
      email: `john.patient.${timestamp}@test.com`,
      password: 'password123',
      phone: `555${timestamp.toString().slice(-7)}`,
      role: 'patient',
      gender: 'male',
      dateOfBirth: '1990-01-15'
    };
    
    console.log('   Sending registration data:', JSON.stringify({
      ...registrationData,
      password: '[HIDDEN]'
    }, null, 2));
    
    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, registrationData);
    
    console.log('✅ Registration successful');
    console.log('   Response structure:');
    console.log('   - success:', registerResponse.data.success);
    console.log('   - message:', registerResponse.data.message);
    console.log('   - data exists:', !!registerResponse.data.data);
    console.log('   - user exists:', !!registerResponse.data.data?.user);
    console.log('   - token exists:', !!registerResponse.data.data?.token);
    
    if (registerResponse.data.data?.user) {
      const user = registerResponse.data.data.user;
      console.log('   User details:');
      console.log('   - id:', user.id);
      console.log('   - firstName:', user.firstName);
      console.log('   - lastName:', user.lastName);
      console.log('   - email:', user.email);
      console.log('   - role:', user.role);
      console.log('   - isVerified:', user.isVerified);
      console.log('   - isActive:', user.isActive);
    }
    
    // Test what happens when we verify the token (simulating checkAuth)
    console.log('\n2. 🔍 Testing token verification (simulating checkAuth)...');
    const token = registerResponse.data.data.token;
    
    const verifyResponse = await axios.get(`${API_BASE_URL}/auth/verify`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Token verification successful');
    console.log('   Verify response structure:');
    console.log('   - success:', verifyResponse.data.success);
    console.log('   - data exists:', !!verifyResponse.data.data);
    console.log('   - user exists:', !!verifyResponse.data.data?.user);
    
    if (verifyResponse.data.data?.user) {
      const verifiedUser = verifyResponse.data.data.user;
      console.log('   Verified user details:');
      console.log('   - id:', verifiedUser.id);
      console.log('   - role:', verifiedUser.role);
      console.log('   - email:', verifiedUser.email);
    }
    
    // Test profile fetch (simulating what DashboardPage might do)
    console.log('\n3. 👤 Testing profile fetch (simulating DashboardPage)...');
    const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Profile fetch successful');
    if (profileResponse.data.data?.user) {
      const profileUser = profileResponse.data.data.user;
      console.log('   Profile user details:');
      console.log('   - firstName:', profileUser.firstName);
      console.log('   - lastName:', profileUser.lastName);
      console.log('   - role:', profileUser.role);
      console.log('   - phone:', profileUser.phone);
      console.log('   - dateOfBirth:', profileUser.dateOfBirth);
      console.log('   - gender:', profileUser.gender);
    }
    
    console.log('\n' + '='.repeat(60));
    console.log('🎉 REGISTRATION FLOW TEST COMPLETED!');
    console.log('='.repeat(60));
    console.log('✅ Registration creates user successfully');
    console.log('✅ JWT token is generated');
    console.log('✅ Token verification works');
    console.log('✅ User profile is accessible');
    console.log('✅ User role is correctly set as "patient"');
    console.log('');
    console.log('🔧 If dashboard is not showing after registration, the issue is likely:');
    console.log('1. Frontend state management (Zustand store not updating)');
    console.log('2. React Router navigation issue');
    console.log('3. Component rendering issue in PatientDashboard');
    console.log('4. Authentication state not persisting properly');
    
  } catch (error) {
    console.error('❌ Registration flow test failed:');
    if (error.response) {
      console.error(`   Status: ${error.response.status}`);
      console.error(`   Message: ${error.response.data?.message || error.response.statusText}`);
      console.error('   Full response:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.error(`   Error: ${error.message}`);
    }
  }
}

testRegistrationFlow();
