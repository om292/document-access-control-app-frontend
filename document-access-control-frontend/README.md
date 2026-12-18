# Document Access Control Frontend

React + Vite frontend for the FSD-16 Document Access Control System.

## Features

- User registration and login
- Role-based USER and ADMIN views
- Document listing and access status
- Access requests and approved-document download actions
- Backend API calls with cookie credentials and CSRF handling

## Technology

- React 18
- Vite 6
- JavaScript
- lucide-react icons

## Run locally

1. Install Node.js LTS (which includes npm).
2. Open a terminal in the `document-access-control-frontend` directory.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a local `.env` file based on `.env.example` and set `VITE_API_BASE_URL` to your backend base URL. Vite exposes variables prefixed with `VITE_` to the frontend build. Do not put secrets in frontend environment variables.
5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite (normally `http://localhost:5173`).

## Deploy to Vercel

The frontend is intended to be deployed as a Vite project on Vercel. The `vercel.json` file in this directory specifies the Vite framework, build command, output directory, and a single-page-app rewrite.

1. Push this project to the GitHub repository `document-access-control-app-frontend`.
2. In Vercel, choose **Add New → Project** and import that GitHub repository.
3. Set the **Root Directory** to `document-access-control-frontend` if the repository contains this project inside that folder. If the project files are at the repository root, leave Root Directory as `./`.
4. Use these build settings (Vercel can also detect them from `vercel.json`):
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add the environment variable `VITE_API_BASE_URL` with the deployed backend base URL, for example `https://document-access-control-app.onrender.com` (do not add a trailing slash).
6. Deploy the project and copy the Vercel deployment URL.
7. In the Render backend environment, set `CORS_ALLOWED_ORIGIN` to the exact deployed Vercel frontend origin. For production cross-site cookies, configure `COOKIE_SECURE=true` and `COOKIE_SAME_SITE=None`.

Do not place database credentials, JWT signing secrets, or other private values in `VITE_` variables. Frontend environment variables are included in the browser bundle.

## Live deployment and submission links

- Frontend GitHub repository: https://github.com/om292/document-access-control-app-frontend
- Frontend live URL: https://document-access-control-app-fronten.vercel.app
- Backend GitHub repository: https://github.com/om292/document-access-control-app
- Backend API base URL: https://document-access-control-app.onrender.com
- Backend Swagger UI: https://document-access-control-app.onrender.com/swagger-ui/index.html

The trainer's evaluation email listed the Swagger alias `https://document-access-control-app.onrender.com/swagger-ui.html`; it may redirect to the `/swagger-ui/index.html` page.
