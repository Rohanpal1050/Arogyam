# Healthcare Platform - Setup Guide

This guide will help you set up and run the Healthcare Platform project.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **Git** - [Download here](https://git-scm.com/downloads)

## Project Structure

```
healthcare-platform/
├── backend/                 # Node.js/Express API server
│   ├── src/
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Custom middleware
│   │   ├── config/         # Database and app configuration
│   │   └── utils/          # Utility functions
│   ├── package.json
│   └── .env.example
├── frontend/               # React TypeScript application
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service functions
│   │   ├── store/          # Zustand state management
│   │   ├── types/          # TypeScript type definitions
│   │   └── utils/          # Utility functions
│   ├── package.json
│   └── .env
└── README.md
```

## Setup Instructions

### 1. Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   # Copy the example environment file
   copy .env.example .env
   
   # Edit the .env file with your configuration
   ```

4. **Configure your .env file:**
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/healthcare_platform
   # Or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/healthcare_platform
   
   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_secure
   JWT_EXPIRES_IN=7d
   
   # Add other configurations as needed
   ```

5. **Start the backend server:**
   ```bash
   # For development with auto-reload
   npm run dev
   
   # For production
   npm start
   ```

   The backend server will start on http://localhost:5000

### 2. Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Verify the .env file exists:**
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the frontend development server:**
   ```bash
   npm start
   ```

   The frontend application will start on http://localhost:3000

### 3. Database Setup

#### Option 1: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service
3. The application will create the database automatically

#### Option 2: MongoDB Atlas (Cloud)
1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Update the MONGODB_URI in your backend .env file

## Running the Application

1. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **In a new terminal, start the frontend:**
   ```bash
   cd frontend
   npm start
   ```

3. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health check: http://localhost:5000/health

## Available Features (Current Implementation)

### Completed ✅
- **Project Structure**: Organized folder structure for both frontend and backend
- **Database Models**: Complete MongoDB schemas for all entities
- **Authentication System**: JWT-based authentication with role-based access control
- **Backend API**: Express server with security middleware and routing setup
- **Frontend Foundation**: React with TypeScript, Tailwind CSS, and routing
- **State Management**: Zustand store for authentication
- **User Roles**: Support for patients, doctors, hospitals, lab assistants, and admins

### In Progress 🔄
- **API Endpoints**: Core CRUD operations for all entities
- **Frontend Components**: Registration, dashboard, and booking components
- **Payment Integration**: Razorpay/Stripe integration
- **File Uploads**: Cloudinary integration for images and documents
- **Video Consultation**: Video calling functionality

### Planned 📋
- **Advanced Features**: Insurance integration, medicine ordering, lab test booking
- **Mobile App**: React Native mobile application
- **AI Features**: Smart symptom checker
- **IoT Integration**: Smart band for health monitoring

## User Roles and Permissions

### 1. **Patient**
- Register and manage profile
- Search and book doctor appointments
- Participate in video consultations
- Download prescriptions
- Order medicines
- Book lab tests
- Manage insurance policies

### 2. **Doctor**
- Manage availability and schedule
- Confirm/reject appointments
- Conduct video consultations
- Generate and upload prescriptions
- Write health blog posts

### 3. **Hospital**
- Manage bed availability
- Handle admission requests
- Coordinate with patients and doctors

### 4. **Lab Assistant**
- Confirm test bookings
- Collect samples
- Upload test reports

### 5. **Admin**
- Manage all users and content
- System monitoring and maintenance

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - User logout

### Other endpoints are under development...

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - Rate limiting

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **Zustand** - State management
- **React Hook Form** - Form handling
- **Yup** - Form validation
- **Axios** - HTTP client
- **Framer Motion** - Animations (planned)

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint and Prettier configurations
- Use meaningful variable and function names
- Write clear comments for complex logic

### Git Workflow
- Create feature branches from main
- Make small, focused commits
- Write descriptive commit messages
- Use pull requests for code review

### Testing (Planned)
- Unit tests with Jest
- Integration tests for API endpoints
- End-to-end tests with Cypress

## Troubleshooting

### Common Issues

1. **Backend not starting:**
   - Check if MongoDB is running
   - Verify environment variables in .env
   - Check for port conflicts

2. **Frontend not connecting to backend:**
   - Ensure backend is running on port 5000
   - Verify REACT_APP_API_URL in frontend .env
   - Check CORS configuration

3. **Database connection issues:**
   - Verify MongoDB URI format
   - Check network connectivity for Atlas
   - Ensure database user permissions

### Getting Help
- Check the console logs for error messages
- Verify all dependencies are installed
- Ensure all environment variables are set correctly

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests for new features
5. Submit a pull request

## License

This project is licensed under the MIT License.

---

For questions or support, please refer to the project documentation or contact the development team.

---

# Express API Server - Setup Guide

This guide will help you set up and run the Express API server for the Healthcare Platform project.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **Git** - [Download here](https://git-scm.com/downloads)

## Project Structure

```
backend/
├── src/
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Custom middleware
│   ├── config/         # Database and app configuration
│   └── utils/          # Utility functions
├── package.json
└── .env.example
```

## Setup Instructions

### 1. Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   # Copy the example environment file
   copy .env.example .env
   
   # Edit the .env file with your configuration
   ```

4. **Configure your .env file:**
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/healthcare_platform
   # Or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/healthcare_platform
   
   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_secure
   JWT_EXPIRES_IN=7d
   
   # Add other configurations as needed
   ```

5. **Start the backend server:**
   ```bash
   # For development with auto-reload
   npm run dev
   
   # For production
   npm start
   ```

   The backend server will start on http://localhost:5000

## Running the Application

1. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Access the API documentation:**
   - Swagger UI: http://localhost:5000/api-docs
   - Postman Collection: [Download here](./postman_collection.json)

3. **Test the API endpoints:**
   - Use Postman or Swagger UI to test the API endpoints
   - Import the Postman collection for easy access to all endpoints

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health check: http://localhost:5000/health

## API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - User logout

### User Management
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID (admin)
- `PUT /api/users/:id` - Update user by ID (admin)
- `DELETE /api/users/:id` - Delete user by ID (admin)

### Doctor Management
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `POST /api/doctors` - Create a new doctor
- `PUT /api/doctors/:id` - Update doctor by ID
- `DELETE /api/doctors/:id` - Delete doctor by ID

### Patient Management
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create a new patient
- `PUT /api/patients/:id` - Update patient by ID
- `DELETE /api/patients/:id` - Delete patient by ID

### Appointment Management
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `POST /api/appointments` - Create a new appointment
- `PUT /api/appointments/:id` - Update appointment by ID
- `DELETE /api/appointments/:id` - Delete appointment by ID

### Prescription Management
- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/:id` - Get prescription by ID
- `POST /api/prescriptions` - Create a new prescription
- `PUT /api/prescriptions/:id` - Update prescription by ID
- `DELETE /api/prescriptions/:id` - Delete prescription by ID

### Payment Management
- `GET /api/payments` - Get all payments
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments` - Create a new payment
- `PUT /api/payments/:id` - Update payment by ID
- `DELETE /api/payments/:id` - Delete payment by ID

### Other endpoints are under development...

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - Rate limiting
- **Swagger UI** - API documentation

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **Zustand** - State management
- **React Hook Form** - Form handling
- **Yup** - Form validation
- **Axios** - HTTP client
- **Framer Motion** - Animations (planned)

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint and Prettier configurations
- Use meaningful variable and function names
- Write clear comments for complex logic

### Git Workflow
- Create feature branches from main
- Make small, focused commits
- Write descriptive commit messages
- Use pull requests for code review

### Testing (Planned)
- Unit tests with Jest
- Integration tests for API endpoints
- End-to-end tests with Cypress

## Troubleshooting

### Common Issues

1. **Backend not starting:**
   - Check if MongoDB is running
   - Verify environment variables in .env
   - Check for port conflicts

2. **Frontend not connecting to backend:**
   - Ensure backend is running on port 5000
   - Verify REACT_APP_API_URL in frontend .env
   - Check CORS configuration

3. **Database connection issues:**
   - Verify MongoDB URI format
   - Check network connectivity for Atlas
   - Ensure database user permissions

### Getting Help
- Check the console logs for error messages
- Verify all dependencies are installed
- Ensure all environment variables are set correctly

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests for new features
5. Submit a pull request

## License

This project is licensed under the MIT License.

---

For questions or support, please refer to the project documentation or contact the development team.

---

# Express API Server - Setup Guide

This guide will help you set up and run the Express API server for the Healthcare Platform project.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **Git** - [Download here](https://git-scm.com/downloads)

## Project Structure

```
backend/
├── src/
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Custom middleware
│   ├── config/         # Database and app configuration
│   └── utils/          # Utility functions
├── package.json
└── .env.example
```

## Setup Instructions

### 1. Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   # Copy the example environment file
   copy .env.example .env
   
   # Edit the .env file with your configuration
   ```

4. **Configure your .env file:**
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/healthcare_platform
   # Or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/healthcare_platform
   
   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_secure
   JWT_EXPIRES_IN=7d
   
   # Add other configurations as needed
   ```

5. **Start the backend server:**
   ```bash
   # For development with auto-reload
   npm run dev
   
   # For production
   npm start
   ```

   The backend server will start on http://localhost:5000

## Running the Application

1. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Access the API documentation:**
   - Swagger UI: http://localhost:5000/api-docs
   - Postman Collection: [Download here](./postman_collection.json)

3. **Test the API endpoints:**
   - Use Postman or Swagger UI to test the API endpoints
   - Import the Postman collection for easy access to all endpoints

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health check: http://localhost:5000/health

## API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - User logout

### User Management
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID (admin)
- `PUT /api/users/:id` - Update user by ID (admin)
- `DELETE /api/users/:id` - Delete user by ID (admin)

### Doctor Management
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `POST /api/doctors` - Create a new doctor
- `PUT /api/doctors/:id` - Update doctor by ID
- `DELETE /api/doctors/:id` - Delete doctor by ID

### Patient Management
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create a new patient
- `PUT /api/patients/:id` - Update patient by ID
- `DELETE /api/patients/:id` - Delete patient by ID

### Appointment Management
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `POST /api/appointments` - Create a new appointment
- `PUT /api/appointments/:id` - Update appointment by ID
- `DELETE /api/appointments/:id` - Delete appointment by ID

### Prescription Management
- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/:id` - Get prescription by ID
- `POST /api/prescriptions` - Create a new prescription
- `PUT /api/prescriptions/:id` - Update prescription by ID
- `DELETE /api/prescriptions/:id` - Delete prescription by ID

### Payment Management
- `GET /api/payments` - Get all payments
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments` - Create a new payment
- `PUT /api/payments/:id` - Update payment by ID
- `DELETE /api/payments/:id` - Delete payment by ID

### Other endpoints are under development...

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - Rate limiting
- **Swagger UI** - API documentation

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **Zustand** - State management
- **React Hook Form** - Form handling
- **Yup** - Form validation
- **Axios** - HTTP client
- **Framer Motion** - Animations (planned)

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint and Prettier configurations
- Use meaningful variable and function names
- Write clear comments for complex logic

### Git Workflow
- Create feature branches from main
- Make small, focused commits
- Write descriptive commit messages
- Use pull requests for code review

### Testing (Planned)
- Unit tests with Jest
- Integration tests for API endpoints
- End-to-end tests with Cypress

## Troubleshooting

### Common Issues

1. **Backend not starting:**
   - Check if MongoDB is running
   - Verify environment variables in .env
   - Check for port conflicts

2. **Frontend not connecting to backend:**
   - Ensure backend is running on port 5000
   - Verify REACT_APP_API_URL in frontend .env
   - Check CORS configuration

3. **Database connection issues:**
   - Verify MongoDB URI format
   - Check network connectivity for Atlas
   - Ensure database user permissions

### Getting Help
- Check the console logs for error messages
- Verify all dependencies are installed
- Ensure all environment variables are set correctly

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests for new features
5. Submit a pull request

## License

This project is licensed under the MIT License.

---

For questions or support, please refer to the project documentation or contact the development team.

---

# Express API Server - Setup Guide

This guide will help you set up and run the Express API server for the Healthcare Platform project.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **Git** - [Download here](https://git-scm.com/downloads)

## Project Structure

```
backend/
├── src/
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Custom middleware
│   ├── config/         # Database and app configuration
│   └── utils/          # Utility functions
├── package.json
└── .env.example
```

## Setup Instructions

### 1. Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   # Copy the example environment file
   copy .env.example .env
   
   # Edit the .env file with your configuration
   ```

4. **Configure your .env file:**
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/healthcare_platform
   # Or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/healthcare_platform
   
   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_secure
   JWT_EXPIRES_IN=7d
   
   # Add other configurations as needed
   ```

5. **Start the backend server:**
   ```bash
   # For development with auto-reload
   npm run dev
   
   # For production
   npm start
   ```

   The backend server will start on http://localhost:5000

## Running the Application

1. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Access the API documentation:**
   - Swagger UI: http://localhost:5000/api-docs
   - Postman Collection: [Download here](./postman_collection.json)

3. **Test the API endpoints:**
   - Use Postman or Swagger UI to test the API endpoints
   - Import the Postman collection for easy access to all endpoints

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health check: http://localhost:5000/health

## API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - User logout

### User Management
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID (admin)
- `PUT /api/users/:id` - Update user by ID (admin)
- `DELETE /api/users/:id` - Delete user by ID (admin)

### Doctor Management
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `POST /api/doctors` - Create a new doctor
- `PUT /api/doctors/:id` - Update doctor by ID
- `DELETE /api/doctors/:id` - Delete doctor by ID

### Patient Management
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create a new patient
- `PUT /api/patients/:id` - Update patient by ID
- `DELETE /api/patients/:id` - Delete patient by ID

### Appointment Management
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `POST /api/appointments` - Create a new appointment
- `PUT /api/appointments/:id` - Update appointment by ID
- `DELETE /api/appointments/:id` - Delete appointment by ID

### Prescription Management
- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/:id` - Get prescription by ID
- `POST /api/prescriptions` - Create a new prescription
- `PUT /api/prescriptions/:id` - Update prescription by ID
- `DELETE /api/prescriptions/:id` - Delete prescription by ID

### Payment Management
- `GET /api/payments` - Get all payments
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments` - Create a new payment
- `PUT /api/payments/:id` - Update payment by ID
- `DELETE /api/payments/:id` - Delete payment by ID

### Other endpoints are under development...

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - Rate limiting
- **Swagger UI** - API documentation

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **Zustand** - State management
- **React Hook Form** - Form handling
- **Yup** - Form validation
- **Axios** - HTTP client
- **Framer Motion** - Animations (planned)

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint and Prettier configurations
- Use meaningful variable and function names
- Write clear comments for complex logic

### Git Workflow
- Create feature branches from main
- Make small, focused commits
- Write descriptive commit messages
- Use pull requests for code review

### Testing (Planned)
- Unit tests with Jest
- Integration tests for API endpoints
- End-to-end tests with Cypress

## Troubleshooting

### Common Issues

1. **Backend not starting:**
   - Check if MongoDB is running
   - Verify environment variables in .env
   - Check for port conflicts

2. **Frontend not connecting to backend:**
   - Ensure backend is running on port 5000
   - Verify REACT_APP_API_URL in frontend .env
   - Check CORS configuration

3. **Database connection issues:**
   - Verify MongoDB URI format
   - Check network connectivity for Atlas
   - Ensure database user permissions

### Getting Help
- Check the console logs for error messages
- Verify all dependencies are installed
- Ensure all environment variables are set correctly

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests for new features
5. Submit a pull request

## License

This project is licensed under the MIT License.

---

For questions or support, please refer to the project documentation or contact the development team.

---

# Express API Server - Setup Guide

This guide will help you set up and run the Express API server for the Healthcare Platform project.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **Git** - [Download here](https://git-scm.com/downloads)

## Project Structure

```
backend/
├── src/
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Custom middleware
│   ├── config/         # Database and app configuration
│   └── utils/          # Utility functions
├── package.json
└── .env.example
```

## Setup Instructions

### 1. Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   # Copy the example environment file
   copy .env.example .env
   
   # Edit the .env file with your configuration
   ```

4. **Configure your .env file:**
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/healthcare_platform
   # Or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/healthcare_platform
   
   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_secure
   JWT_EXPIRES_IN=7d
   
   # Add other configurations as needed
   ```

5. **Start the backend server:**
   ```bash
   # For development with auto-reload
   npm run dev
   
   # For production
   npm start
   ```

   The backend server will start on http://localhost:5000

## Running the Application

1. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Access the API documentation:**
   - Swagger UI: http://localhost:5000/api-docs
   - Postman Collection: [Download here](./postman_collection.json)

3. **Test the API endpoints:**
   - Use Postman or Swagger UI to test the API endpoints
   - Import the Postman collection for easy access to all endpoints

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health check: http://localhost:5000/health

## API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - User logout

### User Management
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID (admin)
- `PUT /api/users/:id` - Update user by ID (admin)
- `DELETE /api/users/:id` - Delete user by ID (admin)

### Doctor Management
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `POST /api/doctors` - Create a new doctor
- `PUT /api/doctors/:id` - Update doctor by ID
- `DELETE /api/doctors/:id` - Delete doctor by ID

### Patient Management
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create a new patient
- `PUT /api/patients/:id` - Update patient by ID
- `DELETE /api/patients/:id` - Delete patient by ID

### Appointment Management
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `POST /api/appointments` - Create a new appointment
- `PUT /api/appointments/:id` - Update appointment by ID
- `DELETE /api/appointments/:id` - Delete appointment by ID

### Prescription Management
- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/:id` - Get prescription by ID
- `POST /api/prescriptions` - Create a new prescription
- `PUT /api/prescriptions/:id` - Update prescription by ID
- `DELETE /api/prescriptions/:id` - Delete prescription by ID

### Payment Management
- `GET /api/payments` - Get all payments
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments` - Create a new payment
- `PUT /api/payments/:id` - Update payment by ID
- `DELETE /api/payments/:id` - Delete payment by ID

### Other endpoints are under development...

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - Rate limiting
- **Swagger UI** - API documentation

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **Zustand** - State management
- **React Hook Form** - Form handling
- **Yup** - Form validation
- **Axios** - HTTP client
- **Framer Motion** - Animations (planned)

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint and Prettier configurations
- Use meaningful variable and function names
- Write clear comments for complex logic

### Git Workflow
- Create feature branches from main
- Make small, focused commits
- Write descriptive commit messages
- Use pull requests for code review

### Testing (Planned)
- Unit tests with Jest
- Integration tests for API endpoints
- End-to-end tests with Cypress

## Troubleshooting

### Common Issues

1. **Backend not starting:**
   - Check if MongoDB is running
   - Verify environment variables in .env
   - Check for port conflicts

2. **Frontend not connecting to backend:**
   - Ensure backend is running on port 5000
   - Verify REACT_APP_API_URL in frontend .env
   - Check CORS configuration

3. **Database connection issues:**
   - Verify MongoDB URI format
   - Check network connectivity for Atlas
   - Ensure database user permissions

### Getting Help
- Check the console logs for error messages
- Verify all dependencies are installed
- Ensure all environment variables are set correctly

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests for new features
5. Submit a pull request

## License

This project is licensed under the MIT License.

---

For questions or support, please refer to the project documentation or contact the development team.

---

# Express API Server - Setup Guide

This guide will help you set up and run the Express API server for the Healthcare Platform project.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **Git** - [Download here](https://git-scm.com/downloads)

## Project Structure

```
backend/
├── src/
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Custom middleware
│   ├── config/         # Database and app configuration
│   └── utils/          # Utility functions
├── package.json
└── .env.example
```

## Setup Instructions

### 1. Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   # Copy the example environment file
   copy .env.example .env
   
   # Edit the .env file with your configuration
   ```

4. **Configure your .env file:**
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/healthcare_platform
   # Or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/healthcare_platform
   
   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_secure
   JWT_EXPIRES_IN=7d
   
   # Add other configurations as needed
   ```

5. **Start the backend server:**
   ```bash
   # For development with auto-reload
   npm run dev
   
   # For production
   npm start
   ```

   The backend server will start on http://localhost:5000

## Running the Application

1. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Access the API documentation:**
   - Swagger UI: http://localhost:5000/api-docs
   - Postman Collection: [Download here](./postman_collection.json)

3. **Test the API endpoints:**
   - Use Postman or Swagger UI to test the API endpoints
   - Import the Postman collection for easy access to all endpoints

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health check: http://localhost:5000/health

## API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - User logout

### User Management
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID (admin)
- `PUT /api/users/:id` - Update user by ID (admin)
- `DELETE /api/users/:id` - Delete user by ID (admin)

### Doctor Management
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `POST /api/doctors` - Create a new doctor
- `PUT /api/doctors/:id` - Update doctor by ID
- `DELETE /api/doctors/:id` - Delete doctor by ID

### Patient Management
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create a new patient
- `PUT /api/patients/:id` - Update patient by ID
- `DELETE /api/patients/:id` - Delete patient by ID

### Appointment Management
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `POST /api/appointments` - Create a new appointment
- `PUT /api/appointments/:id` - Update appointment by ID
- `DELETE /api/appointments/:id` - Delete appointment by ID

### Prescription Management
- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/:id` - Get prescription by ID
- `POST /api/prescriptions` - Create a new prescription
- `PUT /api/prescriptions/:id` - Update prescription by ID
- `DELETE /api/prescriptions/:id` - Delete prescription by ID

### Payment Management
- `GET /api/payments` - Get all payments
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments` - Create a new payment
- `PUT /api/payments/:id` - Update payment by ID
- `DELETE /api/payments/:id` - Delete payment by ID

### Other endpoints are under development...

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - Rate limiting
- **Swagger UI** - API documentation

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **Zustand** - State management
- **React Hook Form** - Form handling
- **Yup** - Form validation
- **Axios** - HTTP client
- **Framer Motion** - Animations (planned)

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint and Prettier configurations
- Use meaningful variable and function names
- Write clear comments for complex logic

### Git Workflow
- Create feature branches from main
- Make small, focused commits
- Write descriptive commit messages
- Use pull requests for code review

### Testing (Planned)
- Unit tests with Jest
- Integration tests for API endpoints
- End-to-end tests with Cypress

## Troubleshooting

### Common Issues

1. **Backend not starting:**
   - Check if MongoDB is running
   - Verify environment variables in .env
   - Check for port conflicts

2. **Frontend not connecting to backend:**
   - Ensure backend is running on port 5000
   - Verify REACT_APP_API_URL in frontend .env
   - Check CORS configuration

3. **Database connection issues:**
   - Verify MongoDB URI format
   - Check network connectivity for Atlas
   - Ensure database user permissions

### Getting Help
- Check the console logs for error messages
- Verify all dependencies are installed
- Ensure all environment variables are set correctly

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests for new features
5. Submit a pull request

## License

This project is licensed under the MIT License.

---

For questions or support, please refer to the project documentation or contact the development team.

---

# Express API Server - Setup Guide

This guide will help you set up and run the Express API server for the Healthcare Platform project.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **Git** - [Download here](https://git-scm.com/downloads)

## Project Structure

```
backend/
├── src/
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Custom middleware
│   ├── config/         # Database and app configuration
│   └── utils/          # Utility functions
├── package.json
└── .env.example
```

## Setup Instructions

### 1. Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   # Copy the example environment file
   copy .env.example .env
   
   # Edit the .env file with your configuration
   ```

4. **Configure your .env file:**
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/healthcare_platform
   # Or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/healthcare_platform
   
   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_secure
   JWT_EXPIRES_IN=7d
   
   # Add other configurations as needed
   ```

5. **Start the backend server:**
   ```bash
   # For development with auto-reload
   npm run dev
   
   # For production
   npm start
   ```

   The backend server will start on http://localhost:5000

## Running the Application

1. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Access the API documentation:**
   - Swagger UI: http://localhost:5000/api-docs
   - Postman Collection: [Download here](./postman_collection.json)

3. **Test the API endpoints:**
   - Use Postman or Swagger UI to test the API endpoints
   - Import the Postman collection for easy access to all endpoints

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health check: http://localhost:5000/health

## API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - User logout

### User Management
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID (admin)
- `PUT /api/users/:id` - Update user by ID (admin)
- `DELETE /api/users/:id` - Delete user by ID (admin)

### Doctor Management
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `POST /api/doctors` - Create a new doctor
- `PUT /api/doctors/:id` - Update doctor by ID
- `DELETE /api/doctors/:id` - Delete doctor by ID

### Patient Management
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create a new patient
- `PUT /api/patients/:id` - Update patient by ID
- `DELETE /api/patients/:id` - Delete patient by ID

### Appointment Management
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `POST /api/appointments` - Create a new appointment
- `PUT /api/appointments/:id` - Update appointment by ID
- `DELETE /api/appointments/:id` - Delete appointment by ID

### Prescription Management
- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/:id` - Get prescription by ID
- `POST /api/prescriptions` - Create a new prescription
- `PUT /api/prescriptions/:id` - Update prescription by ID
- `DELETE /api/prescriptions/:id` - Delete prescription by ID

### Payment Management
- `GET /api/payments` - Get all payments
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments` - Create a new payment
- `PUT /api/payments/:id` - Update payment by ID
- `DELETE /api/payments/:id` - Delete payment by ID

### Other endpoints are under development...

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - Rate limiting
- **Swagger UI** - API documentation

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **Zustand** - State management
- **React Hook Form** - Form handling
- **Yup** - Form validation
- **Axios** - HTTP client
- **Framer Motion** - Animations (planned)

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint and Prettier configurations
- Use meaningful variable and function names
- Write clear comments for complex logic

### Git Workflow
- Create feature branches from main
- Make small, focused commits
- Write descriptive commit messages
- Use pull requests for code review

### Testing (Planned)
- Unit tests with Jest
- Integration tests for API endpoints
- End-to-end tests with Cypress

## Troubleshooting

### Common Issues

1. **Backend not starting:**
   - Check if MongoDB is running
   - Verify environment variables in .env
   - Check for port conflicts

2. **Frontend not connecting to backend:**
   - Ensure backend is running on port 5000
   - Verify REACT_APP_API_URL in frontend .env
   - Check CORS configuration

3. **Database connection issues:**
   - Verify MongoDB URI format
   - Check network connectivity for Atlas
   - Ensure database user permissions

### Getting Help
- Check the console logs for error messages
- Verify all dependencies are installed
- Ensure all environment variables are set correctly

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests for new features
5. Submit a pull request

## License

This project is licensed under the MIT License.

---

For questions or support, please refer to the project documentation or contact the development team.

---

# Express API Server - Setup Guide

This guide will help you set up and run the Express API server for the Healthcare Platform project.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **Git** - [Download here](https://git-scm.com/downloads)

## Project Structure

```
backend/
├── src/
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Custom middleware
│   ├── config/         # Database and app configuration
│   └── utils/          # Utility functions
├── package.json
└── .env.example
```

## Setup Instructions

### 1. Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   # Copy the example environment file
   copy .env.example .env
   
   # Edit the .env file with your configuration
   ```

4. **Configure your .env file:**
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/healthcare_platform
   # Or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/healthcare_platform
   
   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_secure
   JWT_EXPIRES_IN=7d
   
   # Add other configurations as needed
   ```

5. **Start the backend server:**
   ```bash
   # For development with auto-reload
   npm run dev
   
   # For production
   npm start
   ```

   The backend server will start on http://localhost:5000

## Running the Application

1. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Access the API documentation:**
   - Swagger UI: http://localhost:5000/api-docs
   - Postman Collection: [Download here](./postman_collection.json)

3. **Test the API endpoints:**
   - Use Postman or Swagger UI to test the API endpoints
   - Import the Postman collection for easy access to all endpoints

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health check: http://localhost:5000/health

## API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - User logout

### User Management
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID (admin)
- `PUT /api/users/:id` - Update user by ID (admin)
- `DELETE /api/users/:id` - Delete user by ID (admin)

### Doctor Management
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `POST /api/doctors` - Create a new doctor
- `PUT /api/doctors/:id` - Update doctor by ID
- `DELETE /api/doctors/:id` - Delete doctor by ID

### Patient Management
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create a new patient
- `PUT /api/patients/:id` - Update patient by ID
- `DELETE /api/patients/:id` - Delete patient by ID

### Appointment Management
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `POST /api/appointments` - Create a new appointment
- `PUT /api/appointments/:id` - Update appointment by ID
- `DELETE /api/appointments/:id` - Delete appointment by ID

### Prescription Management
- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/:id` - Get prescription by ID
- `POST /api/prescriptions` - Create a new prescription
- `PUT /api/prescriptions/:id` - Update prescription by ID
- `DELETE /api/prescriptions/:id` - Delete prescription by ID

### Payment Management
- `GET /api/payments` - Get all payments
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments` - Create a new payment
- `PUT /api/payments/:id` - Update payment by ID
- `DELETE /api/payments/:id` - Delete payment by ID

### Other endpoints are under development...

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - Rate limiting
- **Swagger UI** - API documentation

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **Zustand** - State management
- **React Hook Form** - Form handling
- **Yup** - Form validation
- **Axios** - HTTP client
- **Framer Motion** - Animations (planned)

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint and Prettier configurations
- Use meaningful variable and function names
- Write clear comments for complex logic

### Git Workflow
- Create feature branches from main
- Make small, focused commits
- Write descriptive commit messages
- Use pull requests for code review

### Testing (Planned)
- Unit tests with Jest
- Integration tests for API endpoints
- End-to-end tests with Cypress

## Troubleshooting

### Common Issues

1. **Backend not starting:**
   - Check if MongoDB is running
   - Verify environment variables in .env
   - Check for port conflicts

2. **Frontend not connecting to backend:**
   - Ensure backend is running on port 5000
   - Verify REACT_APP_API_URL in frontend .env
   - Check CORS configuration

3. **Database connection issues:**
   - Verify MongoDB URI format
   - Check network connectivity for Atlas
   - Ensure database user permissions

### Getting Help
- Check the console logs for error messages
- Verify all dependencies are installed
- Ensure all environment variables are set correctly

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests for new features
5. Submit a pull request

## License

This project is licensed under the MIT License.

---

For questions or support, please refer to the project documentation or contact the development team.

---

# Express API Server - Setup Guide

This guide will help you set up and run the Express API server for the Healthcare Platform project.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **Git** - [Download here](https://git-scm.com/downloads)

## Project Structure

```
backend/
├── src/
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Custom middleware
│   ├── config/         # Database and app configuration
│   └── utils/          # Utility functions
├── package.json
└── .env.example
```

## Setup Instructions

### 1. Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   # Copy the example environment file
   copy .env.example .env
   
   # Edit the .env file with your configuration
   ```

4. **Configure your .env file:**
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/healthcare_platform
   # Or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/healthcare_platform
   
   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_secure
   JWT_EXPIRES_IN=7d
   
   # Add other configurations as needed
   ```

5. **Start the backend server:**
   ```bash
   # For development with auto-reload
   npm run dev
   
   # For production
   npm start
   ```

   The backend server will start on http://localhost:5000

## Running the Application

1. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Access the API documentation:**
   - Swagger UI: http://localhost:5000/api-docs
   - Postman Collection: [Download here](./postman_collection.json)

3. **Test the API endpoints:**
   - Use Postman or Swagger UI to test the API endpoints
   - Import the Postman collection for easy access to all endpoints

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health check: http://localhost:5000/health

## API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - User logout

### User Management
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID (admin)
- `PUT /api/users/:id` - Update user by ID (admin)
- `DELETE /api/users/:id` - Delete user by ID (admin)

### Doctor Management
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `POST /api/doctors` - Create a new doctor
- `PUT /api/doctors/:id` - Update doctor by ID
- `DELETE /api/doctors/:id` - Delete doctor by ID

### Patient Management
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create a new patient
- `PUT /api/patients/:id` - Update patient by ID
- `DELETE /api/patients/:id` - Delete patient by ID

### Appointment Management
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `POST /api/appointments` - Create a new appointment
- `PUT /api/appointments/:id` - Update appointment by ID
- `DELETE /api/appointments/:id` - Delete appointment by ID

### Prescription Management
- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/:id` - Get prescription by ID
- `POST /api/prescriptions` - Create a new prescription
- `PUT /api/prescriptions/:id` - Update prescription by ID
- `DELETE /api/prescriptions/:id` - Delete prescription by ID

### Payment Management
- `GET /api/payments` - Get all payments
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments` - Create a new payment
- `PUT /api/payments/:id` - Update payment by ID
- `DELETE /api/payments/:id` - Delete payment by ID

### Other endpoints are under development...

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - Rate limiting
- **Swagger UI** - API documentation

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **Zustand** - State management
- **React Hook Form** - Form handling
- **Yup** - Form validation
- **Axios** - HTTP client
- **Framer Motion** - Animations (planned)

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint and Prettier configurations
- Use meaningful variable and function names
- Write clear comments for complex logic

### Git Workflow
- Create feature branches from main
- Make small, focused commits
- Write descriptive commit messages
- Use pull requests for code review

### Testing (Planned)
- Unit tests with Jest
- Integration tests for API endpoints
- End-to-end tests with Cypress

## Troubleshooting

### Common Issues

1. **Backend not starting:**
   - Check if MongoDB is running
   - Verify environment variables in .env
   - Check for port conflicts

2. **Frontend not connecting to backend:**
   - Ensure backend is running on port 5000
   - Verify REACT_APP_API_URL in frontend .env
   - Check CORS configuration

3. **Database connection issues:**
   - Verify MongoDB URI format
   - Check network connectivity for Atlas
   - Ensure database user permissions

### Getting Help
- Check the console logs for error messages
- Verify all dependencies are installed
- Ensure all environment variables are set correctly

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests for new features
5. Submit a pull request

## License

This project is licensed under the MIT License.

---

For questions or support, please refer to the project documentation or contact the development team.

---

# Express API Server - Setup Guide

This guide will help you set up and run the Express API server for the Healthcare Platform project.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **Git** - [Download here](https://git-scm.com/downloads)

## Project Structure

```
backend/
├── src/
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Custom middleware
│   ├── config/         # Database and app configuration
│   └── utils/          # Utility functions
├── package.json
└── .env.example
```

## Setup Instructions

### 1. Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   # Copy the example environment file
   copy .env.example .env
   
   # Edit the .env file with your configuration
   ```

4. **Configure your .env file:**
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/healthcare_platform
   # Or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/healthcare_platform
   
   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_secure
   JWT_EXPIRES_IN=7d
   
   # Add other configurations as needed
   ```

5. **Start the backend server:**
   ```bash
   # For development with auto-reload
   npm run dev
   
   # For production
   npm start
   ```

   The backend server will start on http://localhost:5000

## Running the Application

1. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Access the API documentation:**
   - Swagger UI: http://localhost:5000/api-docs
   - Postman Collection: [Download here](./postman_collection.json)

3. **Test the API endpoints:**
   - Use Postman or Swagger UI to test the API endpoints
   - Import the Postman collection for easy access to all endpoints

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health check: http://localhost:5000/health

## API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - User logout

### User Management
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get user by ID (admin)
- `PUT /api/users/:id` - Update user by ID (admin)
- `DELETE /api/users/:id` - Delete user by ID (admin)

### Doctor Management
- `GET /api/doctors` -