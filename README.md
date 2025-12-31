# Backend Intern Assessment – MERN Stack

This is a full-stack MERN application built as part of a backend intern assessment.  
It implements authentication, role-based access control (RBAC), and admin user management with a clean, production-ready architecture.

---

## 🔗 Deployed Links

- **Frontend:** https://purplemerit.vercel.app/
- **Backend API:** https://purplemerit-pfb4.onrender.com

---

##  Tech Stack

**Backend**
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication

**Frontend**
- React (Vite)
- React Router
- Axios

---

## 📂 Project Structure

```text
backend-intern-assessment/
│
├── backend/
│ ├── src/
│ │ ├── config/
│ │ ├── controllers/
│ │ ├── middlewares/
│ │ ├── models/
│ │ ├── routes/
│ │ └── app.js
│ ├── server.js
│ └── package.json
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── hooks/
│ │ ├── pages/
│ │ ├── services/
│ │ └── App.jsx
│ └── package.json
│
└── README.md
```

---

## 🔐 Features

- User signup & login
- JWT-based authentication
- Role-based access control (User / Admin)
- Protected routes
- User profile management
- Admin dashboard with user activation/deactivation
- Pagination for admin user listing

---

## 👥 RBAC (Role-Based Access Control)

- User roles are stored in the database
- Access control is enforced on the backend
- Admin routes are accessible only to users with `admin` role
- No UI option to sign up or log in as admin (role managed securely via DB)

---

## 🚀 Deployment

- Backend deployed on **Render**
- Frontend deployed on **Vercel**
- Environment variables used for production configuration

---

## 👤 Author

Hari Babuji  
Backend Intern Assessment Submission
