# Contact Manager

A web app to manage contacts: add, edit, delete and search, with pagination and form validation.

🔗 Live demo: https://contact-manager-application-nu.vercel.app/ 

> The server runs on a free plan and sleeps when idle, so the first load can take up to a minute.

## Features
- Add, edit and delete contacts
- Search by name or email (debounced)
- Pagination (5 contacts per page)
- React-hook-form with zod validation

## Tech Stack
- **Frontend:** React (Vite), React Router, Axios, Tailwind CSS
- **Backend:** json-server (REST API)
- **Hosting:** Vercel (frontend), Render (API)

## Run locally

```bash
# 1. Start the API
cd server-api
npm install
npm run dev

# 2. Start the app (in a new terminal, from the project root)
npm install
npm run dev
```

The app opens at `http://localhost:5173`.

## Environment variable
`VITE_API_URL`: the API address. If not set, it uses `http://localhost:3000`.

![Contact Manager home page](Homepage/Homepage.png)