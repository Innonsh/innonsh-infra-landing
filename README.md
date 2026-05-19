# Construction ERP — Smart Construction Management, Simplified

Construction ERP is a production-grade, highly responsive web application built with a React (Vite) frontend and a Node.js (Express + MongoDB) backend. It converts a premium static SaaS landing page design into a fully-functional web app with validation, rate-limiting, and an automated lead intake and demo-request system.

---

## Features

- **Pixel-Perfect Frontend Conversion**: Recreated visual styles, gradients, glassmorphism, responsive grids, and typography of the original landing page design.
- **Scroll Reveal & Animations**: Rebuilt dynamic transition triggers using scroll observers in React.
- **Contact & Walkthrough Form**: Built using `react-hook-form` and integrated with a Node.js backend.
- **Database Storage**: Integrates Mongoose models to capture details of potential clients (`fullName`, `email`, `phone`, `company`, `employeeCount`).
- **SMTP Email Notifications**: Uses Nodemailer to send a alert notification email to admins and an automated confirmation template to clients.
- **Form Protection & Security**:
  - **Helmet**: Secures HTTP headers.
  - **CORS**: REST API origins validation.
  - **Rate Limiting**: Protects form submissions from spam.
  - **Input Sanitization**: Cleanses data before DB writes to prevent scripting injection.

---

## Tech Stack

### Frontend
- **Framework**: React.js with Vite
- **Router**: React Router DOM (SPA Architecture)
- **Styling**: Tailwind CSS
- **Form Handling**: React Hook Form
- **Toasts**: React Hot Toast
- **Icons**: Lucide React
- **HTTP Client**: Axios

### Backend
- **Environment**: Node.js & Express.js
- **Database**: MongoDB with Mongoose
- **Mailing**: Nodemailer
- **Security**: Helmet, CORS, and Express Rate Limit
- **Validation**: Validator.js

---

## Project Structure

```text
/construction-erp
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/       # Visual media and graphic resources
│   │   ├── components/   # Section-based modular React components
│   │   ├── hooks/        # Custom React hooks (e.g., useScrollReveal)
│   │   ├── styles/       # Tailwind + custom layout styles
│   │   ├── App.jsx       # Layout orchestrator & routes definition
│   │   └── main.jsx      # React client entry point
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
├── server/
│   ├── config/           # Database configuration
│   ├── controllers/      # Route controllers (contact inquiry processor)
│   ├── models/           # Mongoose schemas (ContactInquiry)
│   ├── routes/           # Express routes definitions
│   ├── middleware/       # Express middlewares (Helmet, CORS, rate limiter)
│   ├── services/         # Email sending logic
│   ├── server.js         # Backend server entry point
│   └── package.json
│
├── .env                  # Project environment variables
├── .env.example          # Template for environment variables
├── README.md
└── package.json          # Root orchestration package
```

---

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB instance (Local community server or Atlas cloud cluster)
- SMTP Credentials (Gmail, SendGrid, Mailtrap, etc.)

### 1. Install Dependencies
Install all workspace dependencies concurrently from the root directory:

```bash
npm run install:all
```

Alternatively, you can install them manually inside their folders:

```bash
# Install root orchestrator packages
npm install

# Install client packages
cd client && npm install

# Install server packages
cd ../server && npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory based on the `.env.example` template:

```ini
# Server Setup
PORT=5000
NODE_ENV=development

# Database
MONGO_URI=mongodb://localhost:27017/construction-erp

# SMTP Settings
SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_pass

# Admin notification recipient
ADMIN_EMAIL=sales@xpertance.in

# Frontend Client URL (CORS verification)
CLIENT_URL=http://localhost:5173
```

Create a `.env` file in the `client/` directory to define the api endpoint URL:

```ini
VITE_API_URL=http://localhost:5000/api
```

---

## Running the Application

### Development Mode
To run both client and server concurrently in development mode (with hot-reloading active):

```bash
npm run dev
```

If you prefer to run them in separate terminal windows:

*   **Run Server only**: `npm run server` (or `npm run dev` inside `server/`)
*   **Run Client only**: `npm run client` (or `npm run dev` inside `client/`)

### Production Build
To bundle the frontend application for production deployment:

```bash
npm run build:client
```

This compiles static assets into `client/dist/`. The Express backend is configured to host this directory as static assets when `NODE_ENV=production`.

---

## Deployment Guide

### Backend (Render / Railway / Heroku)
1. Push this repository to GitHub.
2. Link the repository to your hosting service (e.g. Render, Railway).
3. Set the build command to `npm install` inside the server or root.
4. Set the start command to `npm start` (which runs `node server/server.js`).
5. Configure all Environment variables (`MONGO_URI`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `ADMIN_EMAIL`, `NODE_ENV=production`, `CLIENT_URL`) in the service settings dashboard.

### Database (MongoDB Atlas)
1. Create a free cluster on MongoDB Atlas.
2. Add your server's IP address to the Network Access whitelist.
3. Retrieve your MongoDB Connection String.
4. Add the connection string to your server environment configuration under `MONGO_URI`.

### Frontend (Vercel / Netlify / Static hosting)
If you deploy client and server separately:
1. Link your frontend to Vercel or Netlify.
2. Set the build command to `npm run build` with the output directory set to `dist/`.
3. Set the Environment Variable `VITE_API_URL` to point to your live backend domain (e.g., `https://your-backend-api.com/api`).
4. Update the backend environment variable `CLIENT_URL` to point to the live frontend domain for CORS authorization.
