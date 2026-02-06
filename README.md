Project Overview

This project is a scalable REST API built as part of the Backend Developer Intern assignment.
It demonstrates secure authentication, role-based access control, and CRUD operations on a secondary entity, along with a basic frontend to interact with the APIs.

The backend is the primary focus, and the frontend is kept minimal to validate API integration.

🛠️ Tech Stack
Backend

Node.js

Express.js

SQLite (lightweight relational database)

JWT (jsonwebtoken) – Authentication

bcryptjs – Password hashing

cors & helmet – Security middleware

dotenv – Environment variables

Frontend

React.js (basic UI)

Axios – API communication

Tools

VS Code

PowerShell (Invoke-RestMethod) for API testing

Git & GitHub

📂 Project Structure
backend-assignment/
│
├── app.js                 # Express app entry point
├── db.js                  # SQLite database setup
├── .env                   # Environment variables
│
├── controllers/           # Business logic
│   ├── authController.js
│   └── taskController.js
│
├── middleware/            # Auth & RBAC middleware
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── routes/                # API route definitions (v1)
│   ├── authRoutes.js
│   └── taskRoutes.js
│
├── frontend/              # Basic React frontend
│
└── README.md              # Documentation

🔐 Features Implemented
Authentication & Security

User registration and login

Password hashing using bcrypt

JWT-based authentication

Secure token verification middleware

Role-Based Access Control (RBAC)

Two roles: user and admin

Admin-only access for destructive operations (e.g., delete task)

CRUD Operations

Create Task

Read Tasks

Delete Task (admin only)

API Versioning

All APIs are grouped under:

/api/v1/

🚀 How to Run the Project
1️⃣ Clone Repository
git clone <your-github-repo-url>
cd backend-assignment

2️⃣ Install Dependencies
npm install

3️⃣ Environment Variables

Create a .env file in the root:

PORT=5000
JWT_SECRET=supersecretkey

4️⃣ Start Backend Server
node app.js


Expected output:

Server running on port 5000

🧪 API Testing (Without Postman)

APIs were tested using PowerShell with Invoke-RestMethod.

Register User
Invoke-RestMethod -Uri "http://localhost:5000/api/v1/auth/register" `
-Method POST `
-ContentType "application/json" `
-Body '{"email":"admin@test.com","password":"123456","role":"admin"}'

Login User
Invoke-RestMethod -Uri "http://localhost:5000/api/v1/auth/login" `
-Method POST `
-ContentType "application/json" `
-Body '{"email":"admin@test.com","password":"123456"}'


This returns a JWT token.

Create Task
Invoke-RestMethod -Uri "http://localhost:5000/api/v1/tasks" `
-Method POST `
-Headers @{ Authorization = "Bearer <TOKEN>" } `
-ContentType "application/json" `
-Body '{"title":"Test Task","description":"Assignment demo"}'

🌐 Frontend (Basic UI)

A minimal React frontend is included to:

Log in users

Access protected APIs

Perform CRUD operations

The frontend demonstrates API integration, not UI design.

📈 Scalability & Future Improvements

If scaling this application further, the following can be implemented:

Redis for caching frequently accessed data

Docker for containerization

Nginx as a load balancer

Microservices architecture by separating auth and task services

Rate limiting and logging for production readiness

