# Freelance MarketPlace

Live Site URL: _Pending deployment — update with your Netlify/Firebase/Surge URL once published_

## ✨ Features
- **End-to-end freelance workflow** covering job creation, browsing, acceptance, and completion status.
- **Firebase Authentication** with persistent sessions, Google sign-in, and private routing for protected pages.
- **MongoDB Atlas–backed REST API** powered by Express, enforcing ownership rules and secure data access.
- **Interactive, responsive UI** built with React, TanStack Query, Framer Motion, and a custom dark/light theme.
- **Advanced job discovery** including latest feed, category filters, keyword search, and posted-date sorting.
- **Real-time dashboards** for managing posted jobs and accepted tasks with optimistic UI updates and toast feedback.

## 📦 Project Structure
```
Assignment 10/
├── client/   # React + Vite front-end
└── server/   # Express API with MongoDB + Firebase Admin
```

## 🛠️ Tech Stack
- **Front-end:** React 19, Vite, React Router, TanStack Query, Framer Motion, React Hot Toast, Axios
- **Back-end:** Node.js, Express 5, MongoDB Driver, Firebase Admin, Helmet, CORS, Compression, Morgan
- **Auth & Data:** Firebase Authentication, MongoDB Atlas

## 🔐 Environment Variables

Create `.env` files (not committed) based on the provided examples.

### `client/.env`
```
VITE_API_BASE_URL=https://your-deployed-api.vercel.app/api
VITE_FIREBASE_API_KEY=YOUR_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=assignment-10-20b66.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=assignment-10-20b66
VITE_FIREBASE_STORAGE_BUCKET=assignment-10-20b66.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=759195317540
VITE_FIREBASE_APP_ID=1:759195317540:web:76734011b4bdbc350e6fb1
```

### `server/.env`
```
PORT=5000
MONGODB_URI=mongodb+srv://nigishikder_db_user:<db_password>@cluster0.pgo2qgk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
MONGODB_DB_NAME=freelanceMarketplace
CORS_ALLOWED_ORIGINS=http://localhost:5173,https://your-client-domain.netlify.app
FIREBASE_ADMIN_PROJECT_ID=assignment-10-20b66
FIREBASE_ADMIN_CLIENT_EMAIL=freelance-marketplace@assignment-10-20b66.iam.gserviceaccount.com
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY\n-----END PRIVATE KEY-----\n"
```

> ⚠️ Never commit real credentials. Keep the `.env` files local or configure them in your deployment dashboards (Netlify/Surge/Firebase Hosting for the client and Vercel for the server).

## 🚀 Getting Started

### 1. Install dependencies
```bash
cd server
npm install
cd ../client
npm install
```

### 2. Run the development servers
In one terminal:
```bash
cd server
npm run dev
```

In another terminal:
```bash
cd client
npm run dev
```

- API runs on `http://localhost:5000`
- Front-end runs on `http://localhost:5173`

## ✅ Available Scripts

### Client
- `npm run dev` – start Vite dev server
- `npm run build` – production build
- `npm run preview` – preview production build locally
- `npm run lint` – lint client source

### Server
- `npm run dev` – start Express server with Nodemon
- `npm run start` – start Express server
- `npm run lint` – lint server source

## 🧭 API Overview

| Method | Endpoint                     | Description                               | Auth |
| ------ | ---------------------------- | ----------------------------------------- | ---- |
| GET    | `/api/jobs`                  | List jobs (filters: category, userEmail)  | ❌   |
| GET    | `/api/jobs/latest`           | Latest 6 jobs                             | ❌   |
| GET    | `/api/jobs/mine`             | Jobs posted by authenticated user         | ✅   |
| GET    | `/api/jobs/:jobId`           | Single job detail                         | ✅   |
| POST   | `/api/jobs`                  | Create job                                | ✅   |
| PUT    | `/api/jobs/:jobId`           | Update job (owner-only)                   | ✅   |
| DELETE | `/api/jobs/:jobId`           | Delete job (owner-only)                   | ✅   |
| POST   | `/api/jobs/:jobId/accept`    | Accept job (non-owner)                    | ✅   |
| GET    | `/api/accepted-tasks`        | Accepted tasks for authenticated user     | ✅   |
| DELETE | `/api/accepted-tasks/:taskId`| Mark done/cancel accepted task            | ✅   |

## 🧪 Manual QA Checklist
- [ ] Register, log in, and refresh a private route (session persists)
- [ ] Add, update, and delete jobs from the dashboards
- [ ] Accept someone else’s job (should appear in accepted tasks)
- [ ] Prevent accepting own job (toast error)
- [ ] Switch between light/dark themes and inspect responsive layouts
- [ ] Verify 404 page for unknown routes

## 📤 Deployment Notes
- Deploy the **client** to Netlify, Surge, or Firebase Hosting. Update `VITE_API_BASE_URL` for production.
- Deploy the **server** to Vercel (Node serverless) or another Node-friendly host. Configure environment variables in the dashboard.
- Add the deployed client domain to Firebase Authentication authorized domains.
- Update the live site URL in this README once both sides are live.

---

Crafted for the Programming Hero Assignment 10 milestone — demonstrating a full-stack freelance marketplace with modern tooling, secure auth, and polished UX. Happy building!


