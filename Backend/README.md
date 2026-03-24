# ProjectVerify — Backend Documentation

> **A robust Node.js/Express backend for academic project management, verification, and collaboration.**
> This document details the server architecture, API design, database schemas, and the integration points with the React frontend.

---

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Project Architecture](#project-architecture)
3. [Folder Structure](#folder-structure)
4. [Environment Configuration](#environment-configuration)
5. [Database Models (Schemas)](#database-models-schemas)
6. [API Route Organization](#api-route-organization)
7. [Authentication & Authorization](#authentication--authorization)
8. [File Upload & Storage](#file-upload--storage)
9. [Frontend-Backend Integration](#frontend-backend-integration)
10. [Step-by-Step Installation](#step-by-step-installation)

---

## Tech Stack

| Technology   | Version | Purpose                                     |
| ------------ | ------- | ------------------------------------------- |
| Node.js      | 18.x+   | JavaScript runtime                          |
| Express      | 4.x     | Web framework for building REST APIs        |
| MongoDB      | Any     | NoSQL Database for persistent storage       |
| Mongoose     | 6.x+    | ODM (Object Data Modeling) for MongoDB      |
| JWT          | 8.x     | JSON Web Tokens for stateless authentication |
| Multer       | 1.x     | Middleware for handling multipart/form-data |
| Dotenv       | 16.x    | Environment variable management             |
| CORS         | 2.x     | Handling Cross-Origin Resource Sharing      |

---

## Project Architecture

The backend follows a **feature-based** modular architecture. Instead of grouping all controllers or all models together, the project is divided by domain logic (Admin, Auth, Teacher, Student). This makes the system highly scalable and easier to maintain.

### Three-Layer Pattern per Feature:
1.  **Models**: Define the data structure and Mongoose schemas.
2.  **Controllers**: Contain the business logic and interact with the database.
3.  **Routes**: Define the endpoints and map them to specific controller methods.

---

## Folder Structure

```
Backend/
├── public/                     # Public files (uploads)
│   └── uploads/                # Root folder for all uploaded files
│       └── assignments/        # Student project and assignment submissions
├── src/
│   ├── config/                 # Configuration files
│   │   └── db.js               # Database connection logic
│   ├── features/               # Modular features
│   │   ├── admin/              # Management endpoints (Students, Teachers, Classes)
│   │   │   ├── controllers/    # Admin business logic
│   │   │   ├── models/         # Multi-domain models (Class, Student, Teacher, etc.)
│   │   │   └── routes/         # Specialized admin route files
│   │   ├── auth/               # Identity and access management
│   │   │   ├── controllers/    # Login/Me logic
│   │   │   ├── models/         # User schema & password hashing
│   │   │   └── routes/         # Auth endpoints
│   │   ├── student/            # Student portal logic
│   │   │   ├── controllers/    # Dashboard & submission logic
│   │   │   └── routes/         # Student endpoints
│   │   ├── teacher/            # Teacher portal logic
│   │   │   ├── controllers/    # Class & group management logic
│   │   │   └── routes/         # Teacher endpoints
│   │   └── upload/             # Generic upload handling
│   ├── middleware/             # Express middlewares
│   │   └── auth.js             # JWT verification & role protection
│   ├── utils/                  # Helper utilities (Multer, etc.)
│   │   ├── upload.js           # Multer config for images
│   │   └── uploadDocument.js   # Multer config for documents/ZIPs
│   └── server.js               # Main entry point for the Express server
├── .env                        # Environment variables (sensitive data)
└── package.json                # Project dependencies
```

---

## Environment Configuration

Create a `.env` file in the `Backend/` root with the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_for_tokens
NODE_ENV=development
```

---

## Database Models (Schemas)

### 1. User (`src/features/auth/models/User.js`)
Stores authentication credentials for all roles (Students, Teachers, Admins).
- `name`: Full name
- `email`: Login identifier
- `passcode`: Hashed password
- `role`: (`admin`, `teacher`, `student`)

### 2. Student (`src/features/admin/models/Student.js`)
Extends user info with academic data.
- `userId`: Reference to User
- `studentId`: Unique institutional ID
- `classId`: Link to Class code

### 3. Teacher (`src/features/admin/models/Teacher.js`)
Stores professional academic data.
- `userId`: Reference to User
- `assignedClasses`: Array of class codes the teacher manages

### 4. Class (`src/features/admin/models/Class.js`)
Represents an academic group or unit.
- `code`: Unique identifier (e.g., IT221)
- `title`: Human-readable name
- `semester`: Current semester

### 5. ProjectAssignment (`src/features/admin/models/ProjectAssignment.js`)
Tracks final projects and student submissions (Linked to the `groups` collection in DB).
- `title`: Project title
- `members`: References to Students
- `status`: (`DRAFT`, `SUBMITTED`, `PENDING REVIEW`)
- `documentUrl`: Path to the uploaded submission
- `originalFileName`: User's original file title

### 6. Assignment (`src/features/teacher/models/Assignment.js`)
Tracks homework/tasks created by teachers for specific subjects.

---

## API Route Organization

The server entry point (`server.js`) mounts feature routes under specific path prefixes:

| Prefix                   | Purpose                                     |
| ------------------------ | ------------------------------------------- |
| `/api/auth`              | Login, registration, identity verification  |
| `/api/admin/students`    | CRUD for institutional student records      |
| `/api/admin/teachers`    | CRUD for institutional teacher records      |
| `/api/admin/classes`     | Management of academic classes/semesters    |
| `/api/admin/subjects`    | Linking teachers, subjects, and classes     |
| `/api/teacher`           | Grading, assignment creation, student groups |
| `/api/student`           | Dashboard access, project submission        |
| `/api/upload`            | Generic file upload endpoints               |

---

## Authentication & Authorization

The system uses a custom middleware in `src/middleware/auth.js` to protect sensitive routes.

### `protect`:
Verifies that a valid JWT token is present in the `Authorization` header (`Bearer <token>`). Once verified, it attaches the current user to the `req` object.

### `authorize('role')`:
Ensures the authenticated user has the required permission level.
- `admin`: Full system control.
- `teacher`: Can manage classes, groups, and assignments.
- `student`: Can view personal dashboard and submit work.

---

## File Upload & Storage

The backend is configured to handle both image (profiles) and document (submissions) uploads using **Multer**.

### Upload Paths:
- **Images**: `public/uploads/`
- **Submissions**: `public/uploads/assignments/`

### Static Serving:
All files in `public/uploads/` are served statically.
Frontend Access URL: `http://localhost:5000/uploads/<file_path>`

---

## Frontend-Backend Integration

The frontend communicates with this backend primarily through **RESTful API calls** using `axios`.

### Common Workflow Examples:

#### 1. Student Login
- **Frontend**: Calls `POST /api/auth/login`.
- **Backend**: Validates credentials → Generates JWT → Sends token + user object.
- **Frontend**: Stores token in `localStorage`.

#### 2. Project Submission
- **Frontend**: User drops a file → Calls `POST /api/student/projects/:id/submit`.
- **Backend**: `Multer` saves file to `public/uploads/assignments/` → `ProjectAssignment` model is updated with the path (`/uploads/assignments/filename.pdf`) and status becomes `SUBMITTED`.

#### 3. Teacher Review
- **Frontend**: Teacher visits /groups/:id → Fetches data from `GET /api/teacher/groups/:id`.
- **Backend**: Returns group object containing the `documentUrl`.
- **Frontend**: Prepends the server URL to render the PDF in an iframe.

---

## Step-by-Step Installation

```bash
# 1. Clone the project
# 2. Enter backend directory
cd Backend

# 3. Install dependencies
npm install

# 4. Configure .env file
# (Create .env and add PORT, MONGODB_URI, JWT_SECRET)

# 5. Start the server (Development mode)
npm run dev

# 6. Start the server (Production mode)
npm start
```

---

### Key Relationships
- **User ↔ Student/Teacher**: One-to-One. Every Student/Teacher links back to a User for identity.
- **Class ↔ Student**: One-to-Many. Students are grouped into classes via `classId`.
- **Teacher ↔ Class**: Many-to-Many. Teachers can manage multiple assigned class codes.
- **Project ↔ Student**: Many-to-Many. Project members are referenced by student IDs.

---
*Document Version: 1.1.0*
*Last updated: March 25, 2026*
