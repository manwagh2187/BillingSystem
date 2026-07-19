# Billing System

Full-stack Billing System with Angular frontend and ASP.NET Core backend.

## Repository Structure

- `frontend/billing-web` — Angular application
- `backend/BillingSystem.Api` — ASP.NET Core API
- `backend/BillingSystem.Api.Tests` — backend tests
- `backend/BillingSystem.sln` — solution file

## Prerequisites

- Windows + PowerShell
- Node.js 20.x (recommended with nvm-windows)
- npm 10.x+
- .NET SDK compatible with backend target framework
- Trusted ASP.NET Core HTTPS dev certificate

Trust certificate (one-time):
```powershell
dotnet dev-certs https --trust
```

## Local Ports (Current)

- Frontend: `http://localhost:4200`
- Backend HTTP: `http://localhost:5276` (redirects to HTTPS)
- Backend HTTPS: `https://localhost:7276`
- Health endpoint: `https://localhost:7276/health`

## Run the Application

### 1) Start Backend
```powershell
cd C:\BillingSystem\billing-system\backend\BillingSystem.Api
dotnet run
```

### 2) Start Frontend
```powershell
cd C:\BillingSystem\billing-system\frontend\billing-web
npm install
npm start
```

Open:
- `http://localhost:4200/dashboard`

## Frontend ↔ Backend Connection

Frontend API base URL is set in:
- `frontend/billing-web/src/app/services/health.service.ts`

Current value:
```ts
readonly apiBaseUrl = 'https://localhost:7276';
```

## Verification Checklist

- Backend running on `https://localhost:7276`
- `https://localhost:7276/health` returns HTTP 200 JSON
- Frontend running on `http://localhost:4200`
- Dashboard shows **Backend Health: Status ok**

## Testing

### Frontend tests
```powershell
cd C:\BillingSystem\billing-system\frontend\billing-web
npm test
```

### Backend tests
```powershell
cd C:\BillingSystem\billing-system\backend
dotnet test
```

## Troubleshooting

### Dashboard says backend health failed
- Verify backend is running
- Verify frontend points to `https://localhost:7276`
- Trust dev cert:
```powershell
dotnet dev-certs https --trust
```
- Confirm backend CORS allows:
  - `http://localhost:4200`

### HTTP `/health` returns 307
Expected when HTTPS redirection is enabled.  
Use:
- `https://localhost:7276/health`

### Angular CLI blocked in PowerShell
Use `ng.cmd` instead of `ng`, or run:
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

## Current Baseline

- Angular shell with top navigation
- Routes: Dashboard, Customers, Invoices, Settings
- Backend `/health` endpoint integrated into dashboard
- CORS configured for local development