# JWT Authentication System Documentation

## Overview

This healthcare platform implements a comprehensive JWT (JSON Web Token) authentication system across both backend and frontend. The system provides secure, stateless authentication with token refresh capabilities.

## Features

### Backend Features

1. **JWT Token Generation**
   - Access tokens (default: 7 days expiry)
   - Refresh tokens (default: 30 days expiry)
   - Tokens include issuer and audience claims

2. **Authentication Middleware**
   - `authenticateToken`: Verifies JWT tokens and attaches user to request
   - `authorizeRoles`: Role-based access control
   - `optionalAuth`: Optional authentication for public routes that need user context
   - `verifyOwnership`: Ensures users can only access their own resources

3. **Security Features**
   - Rate limiting on authentication endpoints (5 requests per 15 minutes)
   - Password hashing with bcrypt (10 salt rounds)
   - Token expiration handling
   - Account deactivation checks
   - Comprehensive error codes

4. **Protected Routes**
   All API routes are protected except:
   - `/api/auth/register` - User registration
   - `/api/auth/login` - User login
   - `/api/auth/refresh` - Token refresh
   - Public data endpoints (doctors list, medicines, etc.)

### Frontend Features

1. **Token Management**
   - Automatic token storage in localStorage
   - Automatic token refresh on 401 errors
   - Token persistence across page refreshes
   - Request queue during token refresh

2. **Authentication State**
   - Zustand store for global auth state
   - Persistent storage with localStorage
   - Automatic auth verification on app load

3. **Protected Routes**
   - React Router protected routes
   - Role-based route protection
   - Automatic redirect to login on unauthorized access

## API Endpoints

### Authentication Endpoints

#### POST `/api/auth/register`
Register a new user.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890",
  "role": "patient"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": { ... },
    "token": "access_token_here",
    "refreshToken": "refresh_token_here"
  }
}
```

#### POST `/api/auth/login`
Login user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { ... },
    "token": "access_token_here",
    "refreshToken": "refresh_token_here"
  }
}
```

#### GET `/api/auth/verify`
Verify current token (protected).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Token is valid",
  "data": {
    "user": { ... }
  }
}
```

#### POST `/api/auth/refresh`
Refresh access token using refresh token.

**Request Body:**
```json
{
  "refreshToken": "refresh_token_here"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "token": "new_access_token",
    "refreshToken": "new_refresh_token"
  }
}
```

#### GET `/api/auth/profile`
Get current user profile (protected).

#### POST `/api/auth/logout`
Logout user (protected).

## Environment Variables

### Backend (.env)

```env
# JWT Configuration
JWT_SECRET=your-secret-key-here-min-32-characters
JWT_EXPIRES_IN=7d
JWT_REFRESH_EXPIRES_IN=30d

# Other required variables
MONGODB_URI=mongodb://localhost:27017/healthcare
PORT=5000
FRONTEND_URL=http://localhost:3000
```

## Usage Examples

### Backend - Protecting Routes

```javascript
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

// Protect route - requires authentication
router.get('/protected', authenticateToken, handler);

// Protect route - requires specific role
router.post('/admin-only', 
  authenticateToken, 
  authorizeRoles('admin'), 
  handler
);

// Optional authentication - doesn't fail if no token
router.get('/public', optionalAuth, handler);
```

### Frontend - Using Authentication

```typescript
import { useAuthStore } from '../store/authStore';

// Login
const { login } = useAuthStore();
await login({ email: 'user@example.com', password: 'password' });

// Check authentication
const { isAuthenticated, user } = useAuthStore();

// Logout
const { logout } = useAuthStore();
logout();

// Refresh token manually
const { refreshAccessToken } = useAuthStore();
const success = await refreshAccessToken();
```

### Frontend - Protected Routes

```tsx
import ProtectedRoute from '../components/ProtectedRoute';

// Require authentication
<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

// Require specific role
<Route 
  path="/admin" 
  element={
    <ProtectedRoute allowedRoles={['admin']}>
      <AdminPanel />
    </ProtectedRoute>
  }
/>
```

## Security Best Practices

1. **Token Storage**
   - Tokens are stored in localStorage (consider httpOnly cookies for production)
   - Refresh tokens have longer expiry than access tokens
   - Tokens are automatically cleared on logout

2. **Rate Limiting**
   - Auth endpoints: 5 requests per 15 minutes
   - General endpoints: 100 requests per 15 minutes

3. **Password Security**
   - Minimum 6 characters (consider increasing)
   - Hashed with bcrypt (10 salt rounds)
   - Never returned in API responses

4. **Error Handling**
   - Generic error messages to prevent information leakage
   - Specific error codes for client-side handling
   - Network errors don't clear auth state

5. **Token Refresh**
   - Automatic refresh on 401 errors
   - Request queue during refresh to prevent duplicate requests
   - Fallback to login if refresh fails

## Error Codes

- `NO_TOKEN`: No token provided
- `TOKEN_EXPIRED`: Access token expired
- `INVALID_TOKEN`: Invalid token format
- `USER_NOT_FOUND`: User not found
- `ACCOUNT_DEACTIVATED`: User account is deactivated
- `REFRESH_TOKEN_EXPIRED`: Refresh token expired
- `INVALID_REFRESH_TOKEN`: Invalid refresh token

## Troubleshooting

### Token Expired Errors
- Check `JWT_EXPIRES_IN` in backend .env
- Verify token is being sent in Authorization header
- Check if refresh token is available

### Authentication Failures
- Verify `JWT_SECRET` is set in backend .env
- Check user account is active (`isActive: true`)
- Verify password hashing is working correctly

### Frontend Auth State Issues
- Clear localStorage and re-login
- Check browser console for errors
- Verify API base URL is correct

## Future Enhancements

1. Token blacklisting for logout
2. Multi-device session management
3. Two-factor authentication (2FA)
4. OAuth integration (Google, Facebook)
5. Password reset functionality
6. Email verification
7. Session timeout warnings

