# Healthcare Platform Troubleshooting Guide

## Common Issues and Solutions

### Authentication System Issues

#### 1. Login or Registration Fails

**Symptoms:**
- "Invalid credentials" error when credentials are correct
- Registration form submits but user isn't created
- Token verification fails

**Solutions:**

1. **Check MongoDB Connection:**
   ```bash
   node check-mongodb.js
   ```
   This will verify if your database is properly connected.

2. **Verify JWT Secret:**
   Ensure your `.env` file has a valid `JWT_SECRET` value. If missing, add one:
   ```
   JWT_SECRET=your_secure_random_string
   JWT_EXPIRES_IN=7d
   ```

3. **Test Authentication Flow:**
   ```bash
   node test-auth-fix.js
   ```
   This will test the entire authentication flow and identify specific issues.

4. **Clear Browser Storage:**
   - Open browser developer tools (F12)
   - Go to Application tab > Storage > Clear Site Data
   - Try logging in again

### Database Connection Issues

#### 1. MongoDB Connection Fails

**Symptoms:**
- Server crashes on startup with MongoDB connection errors
- Operations fail with database connection errors
- "MongoNetworkError" in logs

**Solutions:**

1. **Ensure MongoDB is Running:**
   - For local MongoDB: Start MongoDB service
     ```bash
     # Windows
     net start MongoDB
     
     # macOS/Linux
     sudo systemctl start mongod
     ```

2. **Check Connection String:**
   - Verify your connection string in `backend/.env`
   - For local MongoDB: `MONGODB_URI=mongodb://localhost:27017/healthcare_platform`
   - For MongoDB Atlas: `MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/healthcare_platform`

3. **Network Issues:**
   - If using MongoDB Atlas, check your network connection
   - Ensure your IP is whitelisted in MongoDB Atlas

4. **Database User Permissions:**
   - Ensure the database user has read/write permissions

### Server Startup Issues

#### 1. Backend Server Won't Start

**Symptoms:**
- Error messages when running `npm start` or `npm run dev`
- Server starts but crashes immediately

**Solutions:**

1. **Check Dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Port Conflicts:**
   - Check if port 5000 is already in use
   - Change the port in `backend/.env` if needed

3. **Environment Variables:**
   - Ensure all required environment variables are set in `.env`
   - Compare with `.env.example` to identify missing variables

#### 2. Frontend Server Won't Start

**Symptoms:**
- Error messages when running `npm start`
- Blank page in browser

**Solutions:**

1. **Check Dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **API URL Configuration:**
   - Verify `REACT_APP_API_URL` in `frontend/.env`
   - Should be `http://localhost:5000/api` for local development

3. **Port Conflicts:**
   - Check if port 3000 is already in use
   - React will usually suggest an alternative port automatically

## Running the Platform

### Quick Start

Use the provided PowerShell script to start both servers:

```bash
./start-servers.ps1
```

This script will:
1. Check MongoDB connection
2. Start the backend server
3. Start the frontend server
4. Verify both servers are running

### Manual Startup

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

## Testing Authentication

After fixing any issues, run the authentication test script:

```bash
node test-auth-fix.js
```

This will verify that:
- User registration works
- Login works
- Token verification works
- Profile retrieval works
- Logout works

## Contact Support

If you continue to experience issues after trying these solutions, please contact support with:

1. Error messages from console
2. MongoDB connection status
3. Backend server logs
4. Frontend console errors
5. Steps to reproduce the issue