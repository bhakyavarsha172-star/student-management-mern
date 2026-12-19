# Student Management System

A full-stack web application to manage Student, Parent, Department and Staff records, built with the MERN stack (MongoDB Atlas, Express, React, Node.js). It supports complete CRUD operations with live search and a record counter.

## Features

- Separate modules for **Student**, **Parent**, **Department** and **Staff**
- Add, view, edit and delete records (full CRUD)
- Search students by name, email or department
- Live total record count
- Responsive, clean UI with tab-style navigation
- Cloud database using MongoDB Atlas

## Tech Stack

| Layer    | Technology                      |
| -------- | ------------------------------- |
| Frontend | React (Vite), JavaScript, CSS   |
| Backend  | Node.js, Express.js             |
| Database | MongoDB Atlas (cluster), Mongoose |
| Tools    | Git, GitHub, VS Code, Postman   |

## Project Structure

```
student-management/
├── client/          # React frontend (Vite)
│   ├── src/
│   └── package.json
├── server/          # Express backend
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
└── README.md
```

> Adjust folder names above if your project uses different ones.

## Getting Started

### Prerequisites

- Node.js (v18 or above)
- A MongoDB Atlas account and cluster
- Git

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside `server/`:

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
PORT=5000
```

Start the server:

```bash
npm start
```

### 3. Set up the frontend

```bash
cd client
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## MongoDB Atlas Setup

1. Create a free cluster on MongoDB Atlas.
2. Create a database user (Database Access).
3. Under **Network Access**, add your current IP address (or `0.0.0.0/0` for development only).
4. Copy the connection string into `MONGO_URI` in your `.env` file.

## Troubleshooting

**`SSL routines ... tlsv1 alert internal error ... SSL alert number 80`**

This is a MongoDB Atlas connection error, usually caused by your IP not being whitelisted. Add your current IP in Atlas → Network Access, wait about a minute, and restart the server. Also check that your username and password in the connection string are correct.

## API Endpoints (Student module)

| Method | Endpoint             | Description        |
| ------ | -------------------- | ------------------ |
| GET    | `/api/students`      | Get all students   |
| POST   | `/api/students`      | Add a new student  |
| PUT    | `/api/students/:id`  | Update a student   |
| DELETE | `/api/students/:id`  | Delete a student   |

The Parent, Department and Staff modules follow the same pattern.

## Future Improvements

- User authentication and role-based access
- Pagination and sorting
- Export records to CSV or PDF
- Deployment on Render and Vercel

## Author

**Bhakyalakshmi R**
B.Tech Information Technology, Kamaraj College of Engineering and Technology
