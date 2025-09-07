AuthKit – Secure Login/Register App

A full-stack authentication system built with React (frontend), Node.js + Express (backend), and SQLite/Postgres (database).
Features include session-based login, secure password hashing with bcrypt, and protected routes.

🚀 Features

🔑 Register & Login with email + password

🔒 Secure session management with cookies

🗄️ SQLite for development (Postgres-ready for production)

🎨 React frontend with protected routes (Dashboard, Login, Register)

🌐 CORS-enabled for cross-origin frontend-backend communication

🛠️ Tech Stack

Frontend: React, React Router, Axios

Backend: Node.js, Express, express-session, bcrypt

Database: SQLite (development) / PostgreSQL (production on Heroku)

📂 Project Structure
Project-root/
│── backend/
│   ├── server.js         # Express server
│   ├── db.js             # Database setup & queries
│   ├── routes/
│   │   └── auth.js       # Auth routes (register, login, logout, me)
│   ├── package.json      
│   └── Procfile          # For Heroku deployment
│
│── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── api.js        # Axios instance
│   │   ├── pages/        # Register, Login, Dashboard
│   │   └── index.js
│   ├── package.json
│
└── README.md             # This file

⚙️ Setup & Run Locally
1. Backend
cd backend
npm install
npm start


Backend runs at: http://localhost:4000

2. Frontend
cd frontend
npm install
npm start


Frontend runs at: http://localhost:3000

🔗 API Endpoints

POST /api/auth/register → Create new account

POST /api/auth/login → Login user

POST /api/auth/logout → Logout user

GET /api/auth/me → Get current logged-in user

🚀 Deployment
Backend

Deploy to Heroku or Render

Example:

git push heroku main

Frontend

Deploy to Netlify or Vercel

Update api.js with your backend URL:

const api = axios.create({
  baseURL: 'https://your-backend.herokuapp.com/api',
  withCredentials: true,
});

📸 Screenshots
Register

Dashboard

🙌 Author

Built with ❤️ by [Praneeth Eagala]
