# Healthcare Platform - Complete Project Flowchart

This document provides a comprehensive visual representation of the entire healthcare platform architecture, workflows, and data flows.

## Table of Contents
1. [System Architecture Overview](#system-architecture-overview)
2. [Authentication Flow](#authentication-flow)
3. [Patient Workflows](#patient-workflows)
4. [Doctor Workflows](#doctor-workflows)
5. [Hospital Workflows](#hospital-workflows)
6. [Lab Assistant Workflows](#lab-assistant-workflows)
7. [Admin Workflows](#admin-workflows)
8. [Payment Processing Flow](#payment-processing-flow)
9. [Database Schema Relationships](#database-schema-relationships)

---

## System Architecture Overview

```mermaid
graph TB
    subgraph "Client Layer"
        Browser[Web Browser]
        ReactApp[React Frontend<br/>TypeScript + Tailwind CSS]
    end
    
    subgraph "Backend Layer"
        ExpressAPI[Express.js API Server<br/>Port 5000]
        Middleware[Middleware Layer<br/>Auth, Validation, Rate Limiting]
        Controllers[Controllers Layer]
        Services[Services Layer]
    end
    
    subgraph "External Services"
        MongoDB[(MongoDB Database)]
        Cloudinary[Cloudinary<br/>File Storage]
        Razorpay[Razorpay<br/>Payment Gateway]
        Agora[Agora.io<br/>Video Calls]
        EmailService[Nodemailer<br/>Email Notifications]
    end
    
    Browser --> ReactApp
    ReactApp -->|HTTP/HTTPS API Calls| ExpressAPI
    ExpressAPI --> Middleware
    Middleware --> Controllers
    Controllers --> Services
    Services --> MongoDB
    Services --> Cloudinary
    Services --> Razorpay
    Services --> Agora
    Services --> EmailService
    
    style ExpressAPI fill:#4CAF50
    style MongoDB fill:#13AA52
    style ReactApp fill:#61DAFB
```

---

## Authentication Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant AuthMiddleware
    participant Database
    participant JWT

    User->>Frontend: Access Protected Route
    Frontend->>Frontend: Check Local Storage for Token
    alt Token Exists
        Frontend->>Backend: API Request with Bearer Token
        Backend->>AuthMiddleware: Verify Token
        AuthMiddleware->>JWT: Decode & Verify Token
        alt Token Valid
            JWT-->>AuthMiddleware: User ID
            AuthMiddleware->>Database: Fetch User Details
            Database-->>AuthMiddleware: User Object
            AuthMiddleware-->>Backend: req.user attached
            Backend-->>Frontend: Authorized Response
            Frontend-->>User: Show Protected Content
        else Token Invalid/Expired
            JWT-->>AuthMiddleware: Error
            AuthMiddleware-->>Backend: 401 Unauthorized
            Backend-->>Frontend: Error Response
            Frontend-->>Frontend: Clear Token
            Frontend->>Frontend: Redirect to Login
        end
    else No Token
        Frontend->>Frontend: Redirect to Login
    end

    User->>Frontend: Login/Register
    Frontend->>Backend: POST /api/auth/login or /register
    Backend->>Database: Validate Credentials/Create User
    Database-->>Backend: User Data
    Backend->>JWT: Generate Access Token
    JWT-->>Backend: Token
    Backend-->>Frontend: { token, user }
    Frontend->>Frontend: Store Token in Local Storage
    Frontend->>Frontend: Update Auth State (Zustand)
    Frontend-->>User: Redirect to Dashboard
```

---

## Patient Workflows

### Appointment Booking Flow

```mermaid
flowchart TD
    Start([Patient Starts]) --> Browse[Browse Doctors]
    Browse --> Filter[Filter by Specialization/Location]
    Filter --> ViewProfile[View Doctor Profile]
    ViewProfile --> CheckAvailability[Check Available Slots]
    CheckAvailability --> SelectSlot[Select Date & Time]
    SelectSlot --> EnterSymptoms[Enter Symptoms & Urgency]
    EnterSymptoms --> ChooseType{Appointment Type?}
    ChooseType -->|Video| VideoConsult[Video Consultation]
    ChooseType -->|In-Person| InPerson[In-Person Visit]
    VideoConsult --> CalculateFee[Calculate Consultation Fee]
    InPerson --> CalculateFee
    CalculateFee --> PayAdvance[Pay Advance Payment]
    PayAdvance --> Razorpay[Payment Gateway]
    Razorpay -->|Success| CreateAppointment[Create Appointment - Status: Pending]
    Razorpay -->|Failed| PaymentFailed[Show Error]
    PaymentFailed --> PayAdvance
    CreateAppointment --> NotifyDoctor[Notify Doctor via Email]
    NotifyDoctor --> WaitConfirmation[Wait for Doctor Confirmation]
    WaitConfirmation --> DoctorAction{Doctor Action}
    DoctorAction -->|Confirm| Confirmed[Appointment Confirmed]
    DoctorAction -->|Reject| Rejected[Appointment Rejected - Refund]
    Confirmed --> Reminder[Send Reminder 24h Before]
    Reminder --> AppointmentTime{Appointment Time}
    AppointmentTime -->|Video| JoinVideo[Join Video Call]
    AppointmentTime -->|In-Person| VisitClinic[Visit Clinic]
    JoinVideo --> Consult[Consultation Happens]
    VisitClinic --> Consult
    Consult --> Prescription[Doctor Creates Prescription]
    Prescription --> PayRemaining[Pay Remaining Amount]
    PayRemaining --> Razorpay2[Payment Gateway]
    Razorpay2 --> Complete[Appointment Completed]
    Complete --> Feedback[Patient Provides Feedback]
    Feedback --> End([End])
    Rejected --> End
```

### Medicine Ordering Flow

```mermaid
flowchart TD
    Start([Patient Starts]) --> ViewPrescription[View Prescriptions]
    ViewPrescription --> SelectPrescription[Select Prescription]
    SelectPrescription --> ViewMedicines[View Prescribed Medicines]
    ViewMedicines --> AddToCart[Add Medicines to Cart]
    AddToCart --> BrowseStore{Want to Browse Store?}
    BrowseStore -->|Yes| MedicineStore[Browse Medicine Store]
    BrowseStore -->|No| CheckCart[Check Cart]
    MedicineStore --> AddMore[Add More Items]
    AddMore --> CheckCart
    CheckCart --> ReviewOrder[Review Order & Address]
    ReviewOrder --> ApplyDiscount[Apply Discounts/Coupons]
    ApplyDiscount --> Checkout[Proceed to Checkout]
    Checkout --> Payment[Make Payment]
    Payment --> Razorpay[Razorpay Payment]
    Razorpay -->|Success| CreateOrder[Create Medicine Order]
    Razorpay -->|Failed| PaymentError[Payment Failed]
    PaymentError --> Payment
    CreateOrder --> NotifyPharmacy[Notify Pharmacy/Admin]
    NotifyPharmacy --> ProcessOrder[Pharmacy Processes Order]
    ProcessOrder --> ShipOrder[Order Shipped]
    ShipOrder --> Delivery[Deliver to Patient]
    Delivery --> CompleteOrder[Order Completed]
    CompleteOrder --> End([End])
```

### Lab Test Booking Flow

```mermaid
flowchart TD
    Start([Patient Starts]) --> BrowseTests[Browse Test Packages]
    BrowseTests --> FilterTests[Filter by Category/Price]
    FilterTests --> SelectTest[Select Test Package]
    SelectTest --> ChooseType{Test Type?}
    ChooseType -->|Home Visit| HomeVisit[Schedule Home Visit]
    ChooseType -->|Lab Visit| LabVisit[Select Lab Location]
    HomeVisit --> EnterAddress[Enter Address & Preferred Time]
    LabVisit --> SelectSlot[Select Lab Slot]
    EnterAddress --> BookTest[Book Test]
    SelectSlot --> BookTest
    BookTest --> Payment[Make Payment]
    Payment --> Razorpay[Razorpay]
    Razorpay -->|Success| CreateBooking[Create Test Booking - Pending]
    Razorpay -->|Failed| Retry[Retry Payment]
    Retry --> Payment
    CreateBooking --> NotifyLab[Notify Lab Assistant]
    NotifyLab --> ConfirmSlot[Lab Confirms Slot]
    ConfirmSlot --> Reminder[Send Reminder]
    Reminder --> TestDate{Test Date}
    TestDate -->|Home Visit| LabVisits[Lab Assistant Visits Home]
    TestDate -->|Lab Visit| PatientVisits[Patient Visits Lab]
    LabVisits --> CollectSample[Sample Collection]
    PatientVisits --> CollectSample
    CollectSample --> ProcessTest[Process Test in Lab]
    ProcessTest --> UploadReport[Upload Test Report]
    UploadReport --> NotifyPatient[Notify Patient]
    NotifyPatient --> ViewReport[Patient Views Report]
    ViewReport --> End([End])
```

### Hospital Admission Flow

```mermaid
flowchart TD
    Start([Patient Starts]) --> BrowseHospitals[Browse Nearby Hospitals]
    BrowseHospitals --> FilterHospitals[Filter by Type/Department]
    FilterHospitals --> ViewHospital[View Hospital Details]
    ViewHospital --> CheckBeds[Check Bed Availability]
    CheckBeds --> Available{Beds Available?}
    Available -->|No| Waitlist[Add to Waitlist]
    Available -->|Yes| FillDetails[Fill Admission Details]
    Waitlist --> NotifyWhenAvailable[Notify When Available]
    NotifyWhenAvailable --> FillDetails
    FillDetails --> SelectDepartment[Select Department]
    SelectDepartment --> EnterReason[Enter Admission Reason]
    EnterReason --> UploadDocuments[Upload Medical Documents]
    UploadDocuments --> SubmitRequest[Submit Admission Request]
    SubmitRequest --> Payment[Pay Advance Payment]
    Payment --> Razorpay[Razorpay]
    Razorpay -->|Success| CreateRequest[Create Admission Request - Pending]
    Razorpay -->|Failed| PaymentError[Payment Error]
    PaymentError --> Payment
    CreateRequest --> NotifyHospital[Hospital Receives Request]
    NotifyHospital --> ReviewRequest[Hospital Reviews Request]
    ReviewRequest --> Decision{Hospital Decision}
    Decision -->|Approve| Approve[Approve Admission]
    Decision -->|Reject| Reject[Reject - Refund]
    Approve --> AllocateBed[Allocate Bed]
    AllocateBed --> ConfirmAdmission[Admission Confirmed]
    ConfirmAdmission --> NotifyPatient[Notify Patient]
    NotifyPatient --> PatientArrives[Patient Arrives]
    PatientArrives --> AdmissionComplete[Admission Complete]
    AdmissionComplete --> End([End])
    Reject --> End
```

### Insurance Management Flow

```mermaid
flowchart TD
    Start([Patient Starts]) --> BrowsePlans[Browse Insurance Plans]
    BrowsePlans --> ComparePlans[Compare Plans & Coverage]
    ComparePlans --> SelectPlan[Select Insurance Plan]
    SelectPlan --> FillDetails[Fill Personal Details]
    FillDetails --> AddBeneficiaries[Add Beneficiaries Optional]
    AddBeneficiaries --> CalculatePremium[Calculate Premium]
    CalculatePremium --> Payment[Pay Premium]
    Payment --> Razorpay[Razorpay]
    Razorpay -->|Success| ActivatePolicy[Activate Policy]
    Razorpay -->|Failed| PaymentError[Payment Error]
    PaymentError --> Payment
    ActivatePolicy --> PolicyActive[Policy Active]
    PolicyActive --> ManagePolicy[Manage Policy]
    ManagePolicy --> ViewCoverage[View Coverage]
    ManagePolicy --> FileClaim[File Insurance Claim]
    ViewCoverage --> CheckEligibility[Check Service Eligibility]
    FileClaim --> FillClaimForm[Fill Claim Form]
    FillClaimForm --> UploadDocuments[Upload Medical Documents]
    UploadDocuments --> SubmitClaim[Submit Claim]
    SubmitClaim --> ClaimPending[Claim Status: Pending]
    ClaimPending --> AdminReview[Admin Reviews Claim]
    AdminReview --> ClaimDecision{Claim Decision}
    ClaimDecision -->|Approve| ApproveClaim[Claim Approved]
    ClaimDecision -->|Reject| RejectClaim[Claim Rejected]
    ApproveClaim --> ProcessPayment[Process Reimbursement]
    ProcessPayment --> ClaimComplete[Claim Completed]
    RejectClaim --> ClaimComplete
    ClaimComplete --> End([End])
```

---

## Doctor Workflows

### Doctor Dashboard & Availability Management

```mermaid
flowchart TD
    Start([Doctor Logs In]) --> Dashboard[Doctor Dashboard]
    Dashboard --> ViewAppointments[View Appointments]
    Dashboard --> ManageAvailability[Manage Availability]
    Dashboard --> ViewPatients[View Patient History]
    Dashboard --> ViewEarnings[View Earnings]
    Dashboard --> CreateBlog[Create Health Blog]
    
    ViewAppointments --> PendingApps[Pending Appointments]
    PendingApps --> ReviewApp[Review Appointment Request]
    ReviewApp --> Decision{Accept or Reject?}
    Decision -->|Accept| ConfirmApp[Confirm Appointment]
    Decision -->|Reject| RejectApp[Reject Appointment]
    ConfirmApp --> NotifyPatient[Notify Patient]
    RejectApp --> RefundPatient[Refund Advance Payment]
    
    ManageAvailability --> SetSlots[Set Available Time Slots]
    SetSlots --> SelectDays[Select Days of Week]
    SelectDays --> SetTimes[Set Time Ranges]
    SetTimes --> SaveAvailability[Save Availability]
    
    ViewAppointments --> UpcomingApp[Upcoming Appointments]
    UpcomingApp --> AppointmentTime{Appointment Time?}
    AppointmentTime -->|Video| StartVideo[Start Video Consultation]
    AppointmentTime -->|In-Person| MarkCompleted[Mark as Completed]
    StartVideo --> VideoConsult[Conduct Video Consultation]
    VideoConsult --> CreatePrescription[Create Prescription]
    CreatePrescription --> PrescriptionForm[Fill Prescription Form]
    PrescriptionForm --> AddMedicines[Add Medications]
    AddMedicines --> AddTests[Add Lab Tests if Needed]
    AddTests --> AddAdvice[Add Medical Advice]
    AddAdvice --> SavePrescription[Save Prescription]
    SavePrescription --> NotifyPatient[Notify Patient]
    MarkCompleted --> CreatePrescription
    
    ViewEarnings --> EarningsSummary[View Earnings Summary]
    EarningsSummary --> PaymentHistory[View Payment History]
    
    CreateBlog --> BlogForm[Fill Blog Form]
    BlogForm --> AddContent[Add Content & Images]
    AddContent --> PublishBlog[Publish Blog]
    PublishBlog --> End([End])
```

### Prescription Management Flow

```mermaid
flowchart TD
    Start([Doctor Starts]) --> CreatePrescription[Create Prescription]
    CreatePrescription --> UseTemplate{Use Template?}
    UseTemplate -->|Yes| SelectTemplate[Select Prescription Template]
    UseTemplate -->|No| ManualEntry[Manual Entry]
    SelectTemplate --> LoadTemplate[Load Template Data]
    LoadTemplate --> EditTemplate[Edit if Needed]
    EditTemplate --> FillDetails[Fill Patient Details]
    ManualEntry --> FillDetails
    FillDetails --> AddDiagnosis[Add Diagnosis]
    AddDiagnosis --> AddMedications[Add Medications with Dosage]
    AddMedications --> AddLabTests[Add Lab Tests Optional]
    AddLabTests --> AddAdvice[Add Medical Advice]
    AddAdvice --> SetFollowUp{Follow-up Required?}
    SetFollowUp -->|Yes| SetFollowUpDate[Set Follow-up Date]
    SetFollowUp -->|No| ValidatePrescription[Validate Prescription]
    SetFollowUpDate --> ValidatePrescription
    ValidatePrescription --> SavePrescription[Save Prescription]
    SavePrescription --> GeneratePDF[Generate PDF]
    GeneratePDF --> UploadToCloudinary[Upload to Cloudinary]
    UploadToCloudinary --> LinkToAppointment[Link to Appointment]
    LinkToAppointment --> NotifyPatient[Notify Patient]
    NotifyPatient --> End([End])
```

---

## Hospital Workflows

```mermaid
flowchart TD
    Start([Hospital Admin Logs In]) --> Dashboard[Hospital Dashboard]
    Dashboard --> ViewBookings[View Admission Requests]
    Dashboard --> ManageBeds[Manage Bed Availability]
    Dashboard --> ViewStatistics[View Statistics]
    Dashboard --> UpdateProfile[Update Hospital Profile]
    
    ViewBookings --> PendingRequests[Pending Requests]
    PendingRequests --> ReviewRequest[Review Request Details]
    ReviewRequest --> CheckDocuments[Check Medical Documents]
    CheckDocuments --> CheckAvailability[Check Bed Availability]
    CheckAvailability --> Decision{Approve or Reject?}
    Decision -->|Approve| AllocateBed[Allocate Bed]
    Decision -->|Reject| RejectRequest[Reject Request]
    AllocateBed --> UpdateBedCount[Update Available Beds]
    UpdateBedCount --> ConfirmAdmission[Confirm Admission]
    ConfirmAdmission --> NotifyPatient[Notify Patient]
    RejectRequest --> RefundPayment[Refund Payment]
    RefundPayment --> NotifyPatient
    
    ManageBeds --> ViewBeds[View Bed Status]
    ViewBeds --> UpdateBeds[Update Bed Count]
    UpdateBeds --> SetDepartments[Set Department Beds]
    SetDepartments --> SaveChanges[Save Changes]
    
    ViewStatistics --> Revenue[View Revenue]
    ViewStatistics --> Occupancy[View Occupancy Rate]
    ViewStatistics --> Admissions[View Admission History]
    
    End([End])
```

---

## Lab Assistant Workflows

```mermaid
flowchart TD
    Start([Lab Assistant Logs In]) --> Dashboard[Lab Assistant Dashboard]
    Dashboard --> ViewBookings[View Test Bookings]
    Dashboard --> ManagePackages[Manage Test Packages]
    Dashboard --> UploadReports[Upload Test Reports]
    Dashboard --> ViewStatistics[View Statistics]
    
    ViewBookings --> PendingBookings[Pending Bookings]
    PendingBookings --> ReviewBooking[Review Booking Details]
    ReviewBooking --> ConfirmSlot[Confirm or Reschedule Slot]
    ConfirmSlot --> NotifyPatient[Notify Patient]
    NotifyPatient --> TestDate{Test Date}
    TestDate --> CollectSample[Collect Sample]
    CollectSample --> ProcessTest[Process Test in Lab]
    ProcessTest --> GenerateReport[Generate Test Report]
    GenerateReport --> UploadReports
    UploadReports --> FillReport[Fill Report Data]
    FillReport --> UploadFile[Upload Report File]
    UploadFile --> SaveReport[Save Report]
    SaveReport --> NotifyPatient[Notify Patient]
    
    ManagePackages --> CreatePackage[Create Test Package]
    CreatePackage --> SetPrice[Set Price]
    SetPrice --> SetDescription[Set Description]
    SetDescription --> SavePackage[Save Package]
    
    ViewStatistics --> TotalBookings[Total Bookings]
    ViewStatistics --> CompletedTests[Completed Tests]
    ViewStatistics --> Revenue[Revenue]
    
    End([End])
```

---

## Admin Workflows

```mermaid
flowchart TD
    Start([Admin Logs In]) --> Dashboard[Admin Dashboard]
    Dashboard --> ManageUsers[Manage Users]
    Dashboard --> ManageOrders[Manage Orders]
    Dashboard --> ViewAnalytics[View Analytics]
    Dashboard --> ManageContent[Manage Content]
    Dashboard --> SystemSettings[System Settings]
    
    ManageUsers --> ViewAllUsers[View All Users]
    ViewAllUsers --> FilterUsers[Filter by Role]
    FilterUsers --> UserActions{Action?}
    UserActions -->|View| ViewUserDetails[View User Details]
    UserActions -->|Edit| EditUser[Edit User]
    UserActions -->|Deactivate| DeactivateUser[Deactivate User]
    UserActions -->|Delete| DeleteUser[Delete User]
    
    ManageOrders --> ViewAllOrders[View All Orders]
    ViewAllOrders --> OrderActions{Action?}
    OrderActions -->|View| ViewOrderDetails[View Order Details]
    OrderActions -->|Update Status| UpdateOrderStatus[Update Order Status]
    OrderActions -->|Process| ProcessOrder[Process Order]
    
    ViewAnalytics --> RevenueAnalytics[Revenue Analytics]
    ViewAnalytics --> UserAnalytics[User Analytics]
    ViewAnalytics --> AppointmentAnalytics[Appointment Analytics]
    ViewAnalytics --> MedicineAnalytics[Medicine Analytics]
    
    ManageContent --> ManageBlogs[Manage Blogs]
    ManageContent --> ManageMedicines[Manage Medicines]
    ManageContent --> ManageTests[Manage Test Packages]
    
    SystemSettings --> ConfigurePayment[Configure Payment Gateway]
    SystemSettings --> ConfigureEmail[Configure Email Service]
    SystemSettings --> ConfigureStorage[Configure File Storage]
    
    End([End])
```

---

## Payment Processing Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Razorpay
    participant Database

    User->>Frontend: Initiate Payment
    Frontend->>Backend: POST /api/payments/create-order
    Backend->>Database: Create Payment Record (pending)
    Database-->>Backend: Payment ID
    Backend->>Razorpay: Create Order
    Razorpay-->>Backend: Order ID & Amount
    Backend-->>Frontend: { orderId, amount, key }
    Frontend->>Razorpay: Initialize Payment Widget
    Razorpay->>User: Show Payment Form
    User->>Razorpay: Enter Payment Details
    Razorpay->>Razorpay: Process Payment
    alt Payment Success
        Razorpay->>Backend: Webhook: payment.success
        Razorpay-->>Frontend: Payment Success
        Frontend->>Backend: POST /api/payments/verify
        Backend->>Razorpay: Verify Signature
        Razorpay-->>Backend: Verified
        Backend->>Database: Update Payment Status (paid)
        Backend->>Database: Update Resource Status
        Database-->>Backend: Updated
        Backend-->>Frontend: Success Response
        Frontend-->>User: Show Success Message
    else Payment Failed
        Razorpay->>Backend: Webhook: payment.failed
        Razorpay-->>Frontend: Payment Failed
        Frontend->>Backend: POST /api/payments/failure
        Backend->>Database: Update Payment Status (failed)
        Backend-->>Frontend: Failure Response
        Frontend-->>User: Show Error Message
    end
```

---

## Database Schema Relationships

```mermaid
erDiagram
    User ||--o{ Appointment : "patient"
    User ||--o{ Appointment : "doctor"
    User ||--o{ Prescription : "patient"
    User ||--o{ Prescription : "doctor"
    User ||--o{ MedicineOrder : "patient"
    User ||--o{ HealthRecord : "patient"
    User ||--o{ FamilyMember : "patient"
    User ||--o{ Blog : "author"
    User ||--o{ Insurance : "policies"
    
    Appointment ||--o| Prescription : "has"
    Appointment ||--o{ Payment : "has"
    
    Prescription ||--o{ Medicine : "contains"
    Prescription ||--o{ TestPackage : "recommends"
    
    MedicineOrder ||--o{ Medicine : "contains"
    MedicineOrder ||--o{ Payment : "has"
    
    TestPackage ||--o{ TestBooking : "booked_as"
    TestBooking ||--o| User : "patient"
    
    Hospital ||--o{ HospitalBooking : "has"
    HospitalBooking ||--o| User : "patient"
    
    Insurance ||--o{ InsuranceClaim : "has"
    InsuranceClaim ||--o| User : "claimant"
    
    User {
        ObjectId _id PK
        string firstName
        string lastName
        string email UK
        string password
        string phone UK
        string role
        object address
        string specialization
        object availability
    }
    
    Appointment {
        ObjectId _id PK
        ObjectId patient FK
        ObjectId doctor FK
        date appointmentDate
        object timeSlot
        string status
        string consultationType
        object payment
        ObjectId prescription FK
    }
    
    Prescription {
        ObjectId _id PK
        ObjectId appointment FK
        ObjectId patient FK
        ObjectId doctor FK
        string diagnosis
        array medications
        array labTests
        string advice
    }
    
    Medicine {
        ObjectId _id PK
        string name
        string category
        number price
        number stock
    }
    
    MedicineOrder {
        ObjectId _id PK
        ObjectId patient FK
        array items
        object shippingAddress
        string status
        object payment
    }
    
    TestPackage {
        ObjectId _id PK
        string name
        string category
        number price
    }
    
    Hospital {
        ObjectId _id PK
        string name
        string type
        number totalBeds
        number availableBeds
    }
    
    Insurance {
        ObjectId _id PK
        string planName
        number premium
        object coverage
    }
```

---

## API Endpoints Flow

### Authentication Endpoints
```
POST   /api/auth/register     → Create new user
POST   /api/auth/login        → Login user
GET    /api/auth/profile      → Get user profile
POST   /api/auth/logout       → Logout user
GET    /api/auth/verify       → Verify token
POST   /api/auth/refresh      → Refresh token
```

### Appointment Endpoints
```
GET    /api/appointments/doctors/:doctorId/availability → Get availability
POST   /api/appointments                                → Create appointment
GET    /api/appointments                                → Get user appointments
GET    /api/appointments/:id                            → Get appointment details
PUT    /api/appointments/:id/status                     → Update status
PUT    /api/appointments/:id/pay-advance                → Pay advance
PUT    /api/appointments/:id/reschedule                 → Reschedule
POST   /api/appointments/:id/feedback                   → Add feedback
```

### Prescription Endpoints
```
GET    /api/prescriptions                    → Get prescriptions
GET    /api/prescriptions/:id                → Get prescription details
POST   /api/prescriptions                    → Create prescription
PUT    /api/prescriptions/:id                → Update prescription
GET    /api/prescriptions/:id/download       → Download PDF
POST   /api/prescriptions/:id/upload         → Upload prescription image
```

### Medicine Endpoints
```
GET    /api/medicines                        → Get medicines
GET    /api/medicines/categories             → Get categories
GET    /api/medicines/:id                    → Get medicine details
POST   /api/medicines/orders                 → Create order
GET    /api/medicines/orders/my-orders       → Get user orders
GET    /api/medicines/orders/:id             → Get order details
PUT    /api/medicines/orders/:id/status      → Update order status
```

### Test Endpoints
```
GET    /api/tests                            → Get test packages
GET    /api/tests/:id                        → Get test details
POST   /api/tests/bookings                   → Book test
GET    /api/tests/bookings/my-bookings       → Get user bookings
PUT    /api/tests/bookings/:id/status        → Update booking status
POST   /api/tests/bookings/:id/report        → Upload report
```

### Hospital Endpoints
```
GET    /api/hospitals                        → Get hospitals
GET    /api/hospitals/:id                    → Get hospital details
POST   /api/hospitals/admission-request      → Create admission request
GET    /api/hospitals/bookings/my-bookings   → Get user bookings
PUT    /api/hospitals/:id/status             → Update booking status
```

### Insurance Endpoints
```
GET    /api/insurance/plans                  → Get insurance plans
GET    /api/insurance/plans/:id              → Get plan details
POST   /api/insurance/purchase               → Purchase policy
GET    /api/insurance/policies               → Get user policies
POST   /api/insurance/claims                 → File claim
GET    /api/insurance/claims                 → Get claims
GET    /api/insurance/eligibility            → Check eligibility
```

### Video Call Endpoints
```
GET    /api/video/ice-servers                → Get ICE servers
POST   /api/video/generate-room/:appointmentId → Generate room
GET    /api/video/token/:appointmentId       → Get Agora token
POST   /api/video/start/:appointmentId       → Start call
POST   /api/video/end/:appointmentId         → End call
GET    /api/video/room/:roomId               → Get room details
```

### Payment Endpoints
```
POST   /api/payments/webhook                 → Razorpay webhook
POST   /api/payments/create-order            → Create payment order
POST   /api/payments/create-order/medicine   → Create medicine order payment
POST   /api/payments/create-order/test       → Create test order payment
POST   /api/payments/create-order/hospital   → Create hospital order payment
POST   /api/payments/verify                  → Verify payment
POST   /api/payments/failure                 → Handle payment failure
GET    /api/payments/appointment/:appointmentId → Get appointment payment
```

---

## Technology Stack Summary

### Frontend
- **Framework**: React 19.1.1 with TypeScript
- **Routing**: React Router DOM 6.30.1
- **Styling**: Tailwind CSS 3.4.17
- **State Management**: Zustand 4.5.7
- **Forms**: React Hook Form 7.62.0 + Yup 1.7.0
- **HTTP Client**: Axios 1.11.0
- **Video**: Agora RTC SDK 4.24.0
- **Animations**: Framer Motion 12.23.12
- **UI Components**: Headless UI 2.2.7, Heroicons 2.2.0

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose 8.18.0
- **Authentication**: JWT (jsonwebtoken 9.0.2)
- **Password Hashing**: bcryptjs 3.0.2
- **File Upload**: Multer 2.0.2 + Cloudinary 1.41.0
- **Payments**: Razorpay 2.9.6
- **Video**: agora-access-token 2.0.4
- **Email**: Nodemailer 7.0.6
- **Security**: Helmet 8.1.0, CORS 2.8.5, express-rate-limit 8.0.1
- **Validation**: express-validator 7.2.1

### External Services
- **Database**: MongoDB (Atlas or Local)
- **File Storage**: Cloudinary
- **Payment Gateway**: Razorpay
- **Video Conferencing**: Agora.io
- **Email Service**: SMTP (via Nodemailer)

---

## Key Features Implementation

1. **Role-Based Access Control (RBAC)**
   - 5 user roles: Patient, Doctor, Hospital, Lab Assistant, Admin
   - Middleware-based authorization
   - Protected routes on frontend and backend

2. **Authentication & Security**
   - JWT-based authentication
   - Password hashing with bcrypt
   - Token refresh mechanism
   - Rate limiting on auth endpoints
   - CORS configuration
   - Helmet for security headers

3. **Payment Integration**
   - Razorpay integration
   - Webhook handling for payment verification
   - Support for multiple payment types (appointments, medicines, tests, hospital)
   - Advance payment system for appointments

4. **Video Consultations**
   - Agora.io integration
   - Room generation and token management
   - Call start/end tracking
   - Linked to appointments

5. **File Management**
   - Cloudinary integration
   - Support for profile images, prescriptions, test reports, blog images
   - File optimization
   - Signed URLs for secure uploads

6. **Email Notifications**
   - Nodemailer integration
   - Appointment confirmations
   - Payment receipts
   - Status updates

---

## Data Flow Summary

1. **User Registration/Login** → JWT Token → Stored in Local Storage → Used for API Authentication

2. **Appointment Flow**: Patient Books → Doctor Confirms → Payment → Consultation → Prescription

3. **Medicine Order Flow**: Prescription → Add to Cart → Checkout → Payment → Order Processing → Delivery

4. **Test Booking Flow**: Select Test → Choose Type → Payment → Lab Confirms → Sample Collection → Report Upload

5. **Hospital Admission**: Request Admission → Payment → Hospital Approves → Bed Allocation → Admission

6. **Insurance**: Browse Plans → Purchase Policy → File Claims → Admin Reviews → Reimbursement

---

This flowchart document provides a comprehensive overview of the entire healthcare platform architecture, workflows, and data flows. Each section can be expanded further based on specific implementation details.
