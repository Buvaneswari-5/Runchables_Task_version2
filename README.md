RUNCHABLES - TASK

Project Overview:

This is a full-stack web application developed as part of the Runchables Final Practical Assessment.
The project demonstrates modern web development practices using React, MongoDB, and Redis, focusing on clean UI design, proper data flow, and performance optimization through caching, queue management, and social authentication.

The application allows users to create messages, store them in a database, cache the data using Redis, manage cached data independently, process jobs asynchronously with queue management, and authenticate via Google OAuth.

TECHNOLOGY STACK :

Frontend :
  React – Component-based UI development
  Vite – Fast build tool and development server
  React Router DOM – Client-side routing
  Axios – HTTP client for API communication
  Tailwind CSS – Utility-first CSS framework

Backend:
  Node.js – JavaScript runtime
  Express.js – Web framework
  MongoDB – NoSQL database for persistent storage
  Mongoose – MongoDB object modeling
  Redis – In-memory caching system and Pub/Sub messaging
  Bull Queue – Advanced job queue system for async processing
  Processing:
  Passport.js – Authentication middleware with Google OAuth
  OAuth:
  JWT – Secure token-based authentication
  CORS – Cross-origin resource sharing

FEATURES IMPLEMENTED:

Core Functionality :
  Message creation with subject and content (queued processing)
  Persistent data storage using MongoDB with async job processing
  Database message listing with real-time updates
  Push database data to Redis cache
  View Redis cached data separately
  Clear Redis cache from UI
  Google OAuth 2.0 social authentication
  Real-time queue monitoring dashboard
  Live event feed with Server-Sent Events
  Clean and professional UI design
Technical Features :
  RESTful API architecture with authentication middleware
  Asynchronous job processing with Bull Queue
  Redis Pub/Sub for real-time event broadcasting
  Server-Sent Events for live updates
  Error handling and validation with retry logic
  Loading states for better UX
  Fully responsive design
  Seamless navigation between pages
  Queue monitoring and statistics
  Performance optimization through caching

PROJECT STRUCTURE :

  final-project/
├── backend/
│ ├── src/
│ │ ├── config/ # Database, Redis, Passport, Queue setup
│ │ ├── controllers/ # Business logic handlers
│ │ ├── middleware/ # Authentication middleware
│ │ ├── models/ # MongoDB schemas (Message, User)
│ │ ├── routes/ # API endpoints (auth, messages, queue)
│ │ ├── workers/ # Background job processors
│ │ └── server.js # Express server setup
│ ├── .env # Environment variables
│ └── package.json # Backend dependencies
└── frontend/
  ├── src/
  │ ├── api/ # Axios configuration
  │ ├── components/ # Reusable React components (Navbar, ProtectedRoute)
  │ ├── context/ # React context providers (AuthContext)
  │ ├── pages/ # Page components (CreateMessage, DatabaseMessages, RedisMessages, QueueMonitor, Login, AuthCallback)
  │ ├── App.jsx # Main app component with routing
  │ └── main.jsx # App entry point
  ├── public/ # Static assets
  └── package.json # Frontend dependencies

GETTING STARTED

Prerequisites :
  Node.js (v18 or higher)
  MongoDB (running locally)
  Redis (running locally)
  Google OAuth 2.0 credentials
  npm package manager

INSTALLATION & SETUP

Clone the Repository:
  git clone https://github.com/Buvaneswari-5/Runchables_Task_version2.git
  cd final-project

Backend Setup:
  cd backend
  npm install

Frontend Setup:
  cd frontend
  npm install

ENVIRONMENT CONFIGURATION :

Create a `.env` file inside the `backend` directory:
  .env
  PORT=5000
  MONGO_URI=mongodb://127.0.0.1:27017/runchables
  REDIS_URL=redis://127.0.0.1:6379
  JWT_SECRET=your-super-secret-jwt-key
  GOOGLE_CLIENT_ID=your-google-client-id
  GOOGLE_CLIENT_SECRET=your-google-client-secret

RUNNING THE APPLICAION

Start Backend Server:
  cd backend
  npm run dev

Expected Output:
Server running on port 5000
MongoDB Connected Successfully
Redis Connected Successfully
Redis Pub/Sub Connected (publisher + subscriber)
[Worker] Message worker started and listening for jobs...

Start Frontend Server:
  cd frontend
  npm run dev

Expected Output:
  VITE v7.x ready
  ➜ Local: http://localhost:5173/

Application Access:
  Frontend: http://localhost:5173
  Backend API: http://localhost:5000

User Workflow:

  1. Authentication: Login with Google OAuth 2. Create Message: Submit form → Queued for async processing 3. Monitor Queue: Watch real-time processing on Queue Monitor 4. View Database Messages: See processed messages from MongoDB 5. Push to Redis: Cache database messages in Redis 6. View Redis Messages: Display cached data independently 7. Clear Redis Cache: Remove cached data from Redis
API Endpoints:

| Method               | Endpoint                    | Description                  |
| -------------------- | --------------------------- | ---------------------------- |
| **Authentication**   |
| GET                  | `/api/auth/google`          | Initiate Google OAuth        |
| GET                  | `/api/auth/google/callback` | OAuth callback               |
| GET                  | `/api/auth/me`              | Get current user             |
| POST                 | `/api/auth/logout`          | Logout                       |
| **Messages**         |
| POST                 | `/api/messages`             | Create message (queued)      |
| GET                  | `/api/messages`             | Fetch database messages      |
| POST                 | `/api/push-to-redis`        | Push data to Redis           |
| GET                  | `/api/redis/messages`       | Fetch Redis cached data      |
| DELETE               | `/api/redis/clear`          | Clear Redis cache            |
| **Queue Management** |
| GET                  | `/api/queue/stats`          | Get queue statistics         |
| GET                  | `/api/queue/events`         | SSE endpoint for live events |
| DELETE               | `/api/queue/clear`          | Clear queue history          |

UI Features:
Gradient headers for page identification
Card-based layout with hover effects
Real-time queue monitoring dashboard
Live event feed with animations
Loading indicators and transitions
Fully responsive design
Clean typography and spacing
Protected routes with authentication
Modern UI components with TailwindCSS

Architecture Highlights:

Queue Processing Flow:
User submits message → Added to Bull Queue
Worker processes job asynchronously (1.5s simulation)
Message saved to MongoDB
Event published to Redis Pub/Sub
SSE pushes real-time updates to frontend

Real-time Features:
Server-Sent Events for live updates
Redis Pub/Sub for event broadcasting
Queue statistics dashboard
Live processing pipeline visualization
Event history tracking

Performance Optimizations:
Redis caching for faster data retrieval
Asynchronous job processing
Connection pooling for MongoDB and Redis
Efficient SSE instead of polling
Memory management with job cleanup

Developed by : Buvaneswari B
Purpose : Runchables Web Designer – Final Practical Assessment
Date : February 2026
Version: 2.0 (Enhanced with Queue Management & OAuth)
