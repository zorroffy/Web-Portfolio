# Full Stack Portfolio (MERN) – Assignment 3

React (Vite) frontend + Express/MongoDB backend with JWT authentication and Admin/User roles.

## Roles
- **Admin** (seeded in MongoDB): full CRUD on Education, Projects and Contact messages.
- **User** (anyone who signs up): can sign in and *view* Education and Projects only.
- **Visitors**: can send a message through the Contact form.

## API
| Method | URL | Access |
|---|---|---|
| POST | /auth/signup | public (creates role `user`) |
| POST | /auth/signin | public, returns JWT |
| GET | /auth/signout | public (client discards token) |
| GET | /auth/me | signed in |
| GET | /api/education, /api/projects (+ `/:id`) | signed in |
| POST/PUT/DELETE | /api/education, /api/projects | admin |
| POST | /api/contacts | public |
| GET/PUT/DELETE | /api/contacts (+ `/:id`) | admin |

## Run locally
Prerequisites: Node.js LTS and a MongoDB Atlas (or local) database.

```bash
# 1. Backend
cd backend
cp .env.example .env      # then edit MONGO_URI and JWT_SECRET
npm install
npm run seed              # creates the Admin account from .env
npm run dev               # http://localhost:5000

# 2. Frontend (new terminal)
cd frontend
cp .env.example .env
npm install
npm run dev               # http://localhost:5173
```

Default admin (change in `backend/.env` before seeding): `admin@portfolio.com` / `Admin123!`

## Deploy
1. **Database:** MongoDB Atlas free cluster; allow network access `0.0.0.0/0`; copy the connection string.
2. **Backend (Render → New Web Service):** root directory `backend`, build `npm install`, start `npm start`.
   Env vars: `MONGO_URI`, `JWT_SECRET`, `CLIENT_ORIGIN` (your frontend URL, no trailing slash).
   After first deploy, run the seed once (Render Shell: `npm run seed`) or run it locally against the same Atlas URI.
3. **Frontend (Netlify or Vercel):** base directory `frontend`, build `npm run build`, publish `dist`.
   Env var: `VITE_API_URL` = your Render backend URL.
4. Put the frontend URL into the backend's `CLIENT_ORIGIN` and redeploy the backend.

## Before submitting
- Edit the text in `frontend/src/pages/Home.jsx` and the brand in `Navbar.jsx` to be about you.
- Push to GitHub (`.env` is git-ignored – never commit it).

## Video walkthrough checklist
1. Local: start backend + frontend, sign up a new user, show read-only Education/Projects (no edit buttons).
2. Sign out, sign in as admin: add, edit and delete an Education entry and a Project; submit the Contact form and show it under Messages.
3. Show the data in MongoDB Atlas.
4. Repeat quickly on the cloud-hosted site and show the live URL.
