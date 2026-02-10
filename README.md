# Fullstack JWT Authentication with Multi-Role Access

## 📌 Project Overview
This project is a **fullstack web application** built with **React (frontend)** and **Express.js (backend)**.  
It demonstrates **CRUD operations** combined with **JWT-based authentication** and a **multi-role access control system**.

The application is designed to showcase how different user roles interact with the system:
- **Regular User**: Can view the list of users but cannot perform any CRUD operations.
- **Admin**: Has full access to view, create, update, and delete user data.

---

## 🚀 Features
- **Authentication & Authorization**
  - Secure login using JSON Web Tokens (JWT).
  - Role-based access control (User vs Admin).
- **User Management**
  - Admin can perform full CRUD (Create, Read, Update, Delete).
  - Regular users can only view the user list.
- **Frontend**
  - Built with React and Vite.
  - Clean UI for login, user list, and admin dashboard.
- **Backend**
  - Built with Express.js.
  - RESTful API endpoints for authentication and user management.
  - Middleware for JWT verification and role checking.

---

## 🛠️ Tech Stack
**Frontend**
- React
- Vite
- Axios
- Zustand (state management)

**Backend**
- Node.js
- Express.js
- Sequelize / PostgreSQL (or other SQL database)
- JWT for authentication

---

## 📂 Project Structure
