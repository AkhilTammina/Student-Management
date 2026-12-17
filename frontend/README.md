# Student Management System

## About the Project
The Student Management System is a full-stack web application used to manage student details easily. It allows users to add, view, edit, and delete student information.

## Technologies Used

### Frontend
- React.js
- JavaScript
- CSS
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Features
- Add new students
- View all students
- Edit student details
- Delete student records
- View dashboard statistics
- Store student information in MongoDB

## Project Structure

```text
Students-management-system/
│
├── frontend/
│   └── React application
│
└── backend/
    ├── config/
    ├── models/
    ├── controllers/
    ├── routes/
    ├── middleware/
    ├── .env
    └── server.js
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/students` | Add a student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get one student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## How to Run the Project

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Start the Backend

```bash
cd backend
npm install
npm run dev
```

Make sure MongoDB is running and configure your `.env` file.

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL shown in your terminal, usually:

```text
http://localhost:5173
```

## Database

- Database Name: `StudentManagementDB`
- Collection Name: `students`

## Project Purpose

This project was developed to practise full-stack web development and understand how React, Node.js, Express.js, APIs, and MongoDB work together.

---

**Project:** Student Management System  
**Developer:** Akhil  
