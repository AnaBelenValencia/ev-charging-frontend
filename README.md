# EV Charging Frontend

This is the frontend application for managing electric vehicle charging stations and users. It is built with Next.js and React, styled with Tailwind CSS, and uses `next-auth` for authentication and authorization.

## Tech Stack

- Next.js (App Router)
- React
- Tailwind CSS
- ShadCN UI
- Chart.js (`react-chartjs-2`)
- NextAuth (credentials provider)
- Axios (with interceptor)
- TypeScript

## Features

- **User authentication** using credentials with session management via `next-auth`
- **Role-based access control**: only admins can manage users
- **Station management**: view, create, and toggle the status of stations
- **Metrics dashboard** with charts and summaries
- **User management** (admin only)
- **Filters for station list** by status and capacity
- Fully **responsive and accessible UI**

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables
Create a .env.local file in the root folder with the following

NEXTAUTH_SECRET=your_secret_key
NEXTAUTH_URL=http://localhost:3001
API_URL=http://localhost:3000

Make sure the backend API is running on the port you define in API_URL.

### 3. Run the development server
```bash
npm run dev
```

### Project structure
/
├── components/            // Reusable UI components
│   ├── AddStationDialog.tsx
│   ├── CreateUserDialog.tsx
│   ├── DashboardLayout.tsx
│   ├── MetricsDashboard.tsx
│   ├── StationList.tsx
│   ├── UserTable.tsx
├── lib/
│   ├── axios.ts           // Axios instance with auth interceptor
│   └── utils/
│       └── cn.ts          // Tailwind + clsx className utility
├── pages/
│   ├── api/
│   │   └── auth/[...nextauth].ts   // NextAuth config
│   ├── index.tsx          // Login page
│   ├── dashboard.tsx      // Station management page
│   ├── metrics.tsx        // Metrics dashboard
│   └── users.tsx          // User management (admin only)

## Authentication
Authentication is handled using next-auth with a custom credentials provider. When users sign in, the app sends their credentials to the backend and receives a JWT. This token is used to fetch the authenticated user profile and is stored in the session.

All authenticated requests to the backend include the JWT via an Axios interceptor.

### Notes
- The app assumes the backend provides the following endpoints:
- POST /api/users/login
- GET /api/users/profile
- GET /api/users
- POST /api/users/register
- GET /api/stations
- POST /api/stations
- PATCH /api/stations/:id/status
- GET /api/metrics
