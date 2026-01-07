# Healthcare Platform

An intelligent healthcare platform that simplifies the patient journey — from appointment booking to personalized prescriptions and discounted medicine delivery.

## Problem Statement

- Rural or disabled patients may find it hard to visit clinics
- Long queues in hospitals and clinics can delay consultations
- Patients often forget medicine refills or follow-up consultations
- Manual booking errors in offline systems
- Insurance pre-approval processes are slow and paper-based

## Features

### Core Functionalities
- **Doctor-Patient Appointments**: Registration, scheduling, and confirmation system
- **Video Consultations**: Real-time video calls with prescription generation
- **Medicine Ordering**: Prescription-based medicine delivery
- **Test Booking**: Lab tests with home visit or lab visit options
- **Hospital Booking**: Nearby hospital admission system
- **Insurance Integration**: Policy management and coverage verification
- **Health Blogging**: Doctor-authored health articles

### User Roles
- **Patients**: Book appointments, consultations, tests, and medicines
- **Doctors**: Manage availability, conduct consultations, generate prescriptions
- **Lab Assistants**: Confirm test slots, generate and upload reports
- **Hospitals**: Manage bed availability and patient admissions
- **Admins**: Overall system management with comprehensive analytics dashboard

## Tech Stack

### Frontend
- React.js with React Router
- Tailwind CSS for styling
- Zustand/Redux for state management
- React Hook Form + Yup for validation
- Axios for API communication
- Framer Motion for animations

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- JWT Authentication
- Bcrypt for password hashing
- Razorpay/Stripe for payments
- Cloudinary for file uploads
- Nodemailer for email notifications

### Database Collections
- users (doctors, patients, hospitals, admins)
- appointments
- prescriptions
- medicines
- test_packages
- insurance_policies
- blogs
- hospitals

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Git

### Installation

1. Clone the repository

2. Set up backend:
   ```bash
   cd backend
   npm install
   ```

   Create a `.env` file in the backend directory with the following variables:
   ```
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/healthcare_platform
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=7d
   EMAIL_SERVICE=gmail
   EMAIL_USERNAME=your_email@gmail.com
   EMAIL_PASSWORD=your_email_password
   CLIENT_URL=http://localhost:3000
   ```

3. Set up frontend:
   ```bash
   cd frontend
   npm install
   ```

   Create a `.env` file in the frontend directory with the following variables:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_SOCKET_URL=http://localhost:5000
   ```

### Running the Application

**Using the Start Script**

From the root directory, run:
```bash
./start-servers.ps1
```
This will start both the backend and frontend servers and check MongoDB connectivity.

**Manual Start**

1. Start the Backend:
   ```bash
   cd backend
   npm run dev
   ```

2. Start the Frontend:
   ```bash
   cd frontend
   npm start
   ```

### Testing

**Authentication System Test**
```bash
node test-auth-fix.js
```

**MongoDB Connection Test**
```bash
node check-mongodb.js
```

## Documentation

### User Guide
Refer to `USER_GUIDE.md` for detailed instructions on how to use the platform based on your role.

### Deployment Guide
Refer to `DEPLOYMENT.md` for instructions on deploying the application to production environments.

### Test Plan
Refer to `TEST_PLAN.md` for the comprehensive testing strategy and test cases.

### Troubleshooting
If you encounter any issues with the platform, please refer to the `TROUBLESHOOTING.md` file for common problems and solutions, including:

- Authentication system issues
- Database connection problems
- Server startup errors
- Frontend/backend communication issues

## Implemented Features

### Role-Specific Dashboards
- **Admin Dashboard**: Comprehensive analytics, user statistics, revenue charts, and activity logs
- **Lab Assistant Dashboard**: Test request management, package statistics, and performance metrics
- **Doctor Dashboard**: Appointment management, patient history, and prescription tracking
- **Patient Dashboard**: Appointment history, prescriptions, and health records

### SEO Optimization
- Implemented meta tags for better search engine visibility
- Added sitemap.xml and robots.txt for improved crawling
- Optimized page load times and mobile responsiveness

### Mobile Responsiveness
- Fully responsive design that works on all device sizes
- Touch-friendly interface elements
- Optimized images and layouts for mobile devices

## Future Enhancements
- AI-based Smart Symptom Checker
- Smart Band integration for health monitoring
- Native mobile applications
- Advanced analytics and reporting
- Voice-enabled features

## License
This project is licensed under the MIT License.
