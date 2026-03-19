# Admin Portal - Database Schema Analysis

This document outlines the proposed database architecture for the Administrative System, focusing on a **Unified Login** approach for all system roles.

## 🔑 Unified Authentication Architecture
The system uses a single login portal for three distinct roles. Access is controlled via a combination of a **Unique System ID** and a **Passcode/Password**.

### Login Logic
- **Admin**: Uses `adminEmail` or `adminId` + `password`.
- **Teacher**: Uses `teacherId` (e.g., TC-2024-001) + `passcode`.
- **Student**: Uses `studentId` (e.g., ST-2024-001) + `passcode`.

The backend identifies the user role during authentication and directs them to the respective portal (Admin Dashboard, Teacher Portal, or Student View).

## 🗄️ Proposed Collections & Schemas

### 1. Users (The Authority Collection)
Centralized authentication and role management.
```json
{
  "systemId": "string (unique, e.g., TC-2024-001, ST-2024-001, ADM-01)",
  "email": "string (unique)",
  "password": "string (hashed password/passcode)",
  "role": "enum ['admin', 'teacher', 'student']",
  "accountStatus": "enum ['active', 'suspended', 'pending']",
  "lastLogin": "date"
}
```

### 2. Students
```json
{
  "userId": "ObjectId (ref: User)",
  "studentId": "string (unique)",
  "name": "string",
  "photo": "string (url)",
  "classId": "ObjectId (ref: Class)",
  "enrollmentDate": "date",
  "personalInfo": {
    "phone": "string",
    "address": "string",
    "dob": "date"
  }
}
```

### 3. Teachers
```json
{
  "userId": "ObjectId (ref: User)",
  "teacherId": "string (unique)",
  "name": "string",
  "photo": "string (url)",
  "faculty": "string",
  "department": "string",
  "skills": ["string"],
  "assignedClasses": ["ObjectId (ref: Class)"]
}
```

### 4. Classes
```json
{
  "code": "string (unique)",
  "name": "string",
  "category": "enum ['ACADEMIC', 'LAB BASED', 'THEORY', 'WORKSHOP', 'SEMINAR']",
  "faculty": "string",
  "students": ["ObjectId (ref: Student)"],
  "teachers": ["ObjectId (ref: Teacher)"]
}
```

## 🛡️ Control & Security
1.  **Role-Based Access Control (RBAC)**: Middleware will verify the `role` in the JWT/Session token for every API request.
2.  **ID-Based Identification**: In the unified login, the backend will first look up the `User` by `systemId`. 
3.  **Dynamic Redirection**: Upon successful login, the API response will include the `role` and a `redirectUrl`.

## Next Steps
1.  **Refine Authentication API**: Create a single `/api/auth/login` endpoint that handles all three ID types.
2.  **Mongoose Schema Implementation**: Translate these definitions into code.
