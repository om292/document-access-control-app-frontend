# Document Access Control System — Frontend

Frontend application for the FSD-16 Document Access Control System. The application is named **DocuGate** and provides a role-based interface for users and administrators to manage document access.

## 1. Live deployment

- **Frontend:** https://document-access-control-app-fronten.vercel.app
- **Frontend GitHub repository:** https://github.com/om292/document-access-control-app-frontend
- **Backend API:** https://document-access-control-app.onrender.com
- **Backend Swagger UI:** https://document-access-control-app.onrender.com/swagger-ui/index.html

The frontend and backend are maintained in separate GitHub repositories. The frontend communicates with the Spring Boot backend through its REST API.

## 2. Project overview

DocuGate provides two role-based workspaces:

### USER
- Register a new account and sign in.
- Browse active documents in the document library.
- Search the available documents.
- Submit an access request with a reason.
- View the access status associated with documents.
- Download a document only after an administrator approves the request.
- Sign out.

### ADMIN
- Sign in to the administrator workspace.
- View and refresh the document list.
- Upload documents with a title, description, and file.
- View access requests submitted by users.
- Approve or reject pending access requests.
- Sign out.

The backend enforces authorization and the document-download approval rule. Hiding or showing an action in the frontend is not a replacement for backend security checks.

## 3. Technology stack

- React 18
- Vite 6
- JavaScript (ES modules)
- Lucide React icons
- Fetch API for backend communication
- CSS for application styling
- Vercel for frontend deployment

## 4. Repository structure

The frontend application is kept inside the project directory in this repository.

```text
document-access-control-app-frontend/
├── README.md
└── document-access-control-frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── api.js
    │   └── style.css
    ├── .env.example
    ├── .gitignore
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vercel.json
    └── vite.config.js
```

## 5. Frontend API configuration

The API base URL is read from the Vite environment variable:

```env
VITE_API_BASE_URL=https://document-access-control-app.onrender.com
```

If the variable is not set, the development fallback is `http://localhost:8080`.

Set `VITE_API_BASE_URL` in the Vercel project environment variables for the deployed frontend. After changing a Vercel environment variable, redeploy the frontend for the change to take effect.

The API helper in `src/api.js`:
- Uses `fetch()` to call the backend.
- Includes browser cookies with `credentials: 'include'`.
- Sends JSON content headers for JSON request bodies.
- Fetches a fresh CSRF token before each state-changing request.
- Sends the token using the `X-XSRF-TOKEN` request header.
- Handles JSON and text responses and reports API errors to the UI.

## 6. Backend API endpoints used by the frontend

**Backend base URL:** configured through `VITE_API_BASE_URL`.

The following table lists the backend endpoints called by the frontend application. The backend remains responsible for validating authentication, roles, CSRF tokens, and access permissions.

### 6.1 Authentication and session

| Method | Endpoint | Access | Frontend purpose |
|---|---|---|---|
| GET | `/api/auth/csrf` | Public | Obtains a CSRF token before a state-changing request. |
| POST | `/api/auth/register` | Public | Creates a USER account from the registration form. |
| POST | `/api/auth/login` | Public | Signs in a user or administrator. |
| GET | `/api/auth/me` | Authenticated | Checks the current session and obtains the signed-in user's details and role. |
| POST | `/api/auth/logout` | Authenticated | Signs out and clears the authentication session. |

**Registration request body**

```json
{
  "name": "Example User",
  "email": "user@example.com",
  "password": "password123"
}
```

**Login request body**

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### 6.2 Document library

| Method | Endpoint | Access | Frontend purpose |
|---|---|---|---|
| GET | `/api/documents` | USER | Loads active documents for the user document library. |
| GET | `/api/admin/documents` | ADMIN | Loads documents for the administrator workspace. |
| GET | `/api/documents/{id}/download` | USER with approved access | Downloads a document after access has been approved. |

The frontend sends the browser's credentials when downloading a document. The backend checks the user's approved access request before returning the file.

### 6.3 User access requests

| Method | Endpoint | Access | Frontend purpose |
|---|---|---|---|
| POST | `/api/documents/{id}/access-requests` | USER | Submits an access request for a selected document. |
| GET | `/api/access-requests/my` | USER | Retrieves the signed-in user's access requests and displays their statuses. |

**Create access request body**

```json
{
  "reason": "I need this document for my project."
}
```

A new request is normally shown as `PENDING` until an administrator reviews it.

### 6.4 Administrator document upload

| Method | Endpoint | Access | Frontend purpose |
|---|---|---|---|
| POST | `/api/admin/documents` | ADMIN | Uploads a document to the shared document library. |

The frontend submits this request as `multipart/form-data` with these fields:

- `title` — document title (required)
- `description` — document description
- `file` — selected document file (required)

### 6.5 Administrator access-request review

| Method | Endpoint | Access | Frontend purpose |
|---|---|---|---|
| GET | `/api/admin/access-requests` | ADMIN | Loads access requests for the administrator review queue. |
| PATCH | `/api/admin/access-requests/{id}/decision` | ADMIN | Approves or rejects a selected access request. |

**Review request body — approve**

```json
{
  "status": "APPROVED",
  "reviewComment": ""
}
```

**Review request body — reject**

```json
{
  "status": "REJECTED",
  "reviewComment": ""
}
```

The frontend currently sends an empty review comment for these decisions. The backend accepts the decision and enforces administrator authorization.

## 7. Authentication, roles, and security

- The backend authenticates sessions using an HttpOnly JWT cookie.
- The frontend includes cookies in API requests using `credentials: 'include'`.
- The frontend obtains a CSRF token from `GET /api/auth/csrf` before each state-changing request and sends it in the `X-XSRF-TOKEN` header.
- The frontend checks the authenticated user's role to display the USER or ADMIN workspace.
- USER and ADMIN permissions are enforced by the backend, not only by the frontend.
- A USER can download a document only when the backend confirms that the user's access request has been approved.
- Do not put database credentials, JWT secrets, administrator passwords, or other private backend configuration in frontend source code or public Vite variables.

## 8. Run locally

### Prerequisites

- Node.js
- npm
- The Document Access Control backend running locally or deployed

### Steps

1. Clone the frontend repository:

   ```bash
   git clone https://github.com/om292/document-access-control-app-frontend.git
   ```

2. Open the frontend application directory:

   ```bash
   cd document-access-control-app-frontend/document-access-control-frontend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure `VITE_API_BASE_URL` to point to the backend API. For a local backend, use:

   ```env
   VITE_API_BASE_URL=http://localhost:8080
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Create a production build:

   ```bash
   npm run build
   ```

7. Preview the production build locally:

   ```bash
   npm run preview
   ```

## 9. Deployment

The frontend is deployed on Vercel.

- **Frontend live URL:** https://document-access-control-app-fronten.vercel.app
- **Frontend repository:** https://github.com/om292/document-access-control-app-frontend
- **Backend API:** https://document-access-control-app.onrender.com

Configure `VITE_API_BASE_URL` in Vercel to use the deployed backend URL, and ensure the backend CORS configuration allows the deployed frontend origin with credentials. Redeploy after changing environment variables.

## 10. Related project

The Spring Boot backend is maintained separately and contains the API implementation, database integration, authentication, role-based authorization, document storage, and access-control rules.

- Backend GitHub repository: https://github.com/om292/document-access-control-app
- Backend live service: https://document-access-control-app.onrender.com
- Backend Swagger UI: https://document-access-control-app.onrender.com/swagger-ui/index.html
