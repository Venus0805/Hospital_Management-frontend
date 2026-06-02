# 🏥 Hospital Management System — Frontend

Frontend application for the Hospital Management System built using **React.js** with **JWT Authentication** and **Role-Based Access Control (RBAC)**.

This application allows users to securely log in and access different modules based on their roles.

---

## 🚀 Features

- JWT Login Authentication
- Role-Based Access (ADMIN / DOCTOR)
- Secure Token Storage
- Patient Management (CRUD)
- Doctor Management (CRUD)
- Protected Page Navigation
- REST API Integration
- Responsive UI using Bootstrap
- React Routing

---

## 👤 User Roles

### ADMIN
- View Doctors
- Add Doctors
- Update Doctors
- Delete Doctors
- View Patients
- Add Patients
- Update Patients
- Delete Patients

### DOCTOR
- View Patients
- Add Patients
- Update Patients
- Delete Patients

---

## 🛠 Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- Bootstrap
- JavaScript
- HTML
- CSS

### Backend Integration
- Spring Boot
- Spring Security
- JWT Authentication
- MySQL

---

## 📁 Project Structure

```text
src

├── pages
│   ├── Patients.jsx
│   └── Doctors.jsx
│
├── App.jsx
├── main.jsx
├── App.css
└── index.css
```

---

## ⚙️ Installation

Clone repository:

```bash
git clone <repository-url>
```

Move into project:

```bash
cd hospital-frontend
```

Install dependencies:

```bash
npm install
```

Start application:

```bash
npm run dev
```

Application runs at:

```text
http://localhost:5173
```

---

## 🔐 Authentication Flow

```text
User Login
    ↓
JWT Token Generated
    ↓
Token Stored in Local Storage
    ↓
Token Sent with API Requests
    ↓
Backend Validates Token
    ↓
Role-Based Access Applied
```

---

## 🌐 API Configuration

Backend URL:

```text
http://localhost:8081
```

Authentication Endpoint:

```text
POST /api/auth/login
```

Patients API:

```text
/api/patients
```

Doctors API:

```text
/api/doctors
```

---

## 📸 Screens

- Login Page
- Patients Dashboard
- Doctors Dashboard
- CRUD Forms

---

## 🧪 Run Requirements

- Node.js
- npm
- Spring Boot Backend Running
- MySQL Database Running

---

## 👨‍💻 Author

Developed as a Full Stack Hospital Management System project using React and Spring Boot.
