# Billing System - Project Setup and Scaffolding Guide

This repository is the initial scaffold for the Billing System project.

## Tech stack

| Layer | Technology | Version |
|------|------------|---------|
| Frontend | Angular | 19.x |
| Backend | .NET Web API (controllers) | .NET 9 |
| Database | MongoDB Community Server | 7.x or 8.x |
| Language FE | TypeScript | 5.7.x |
| Language BE | C# | 13 |

## Prerequisites

- .NET 9 SDK
- Node.js 20 LTS
- Angular CLI 19
- MongoDB Community Server
- MongoDB Shell (mongosh)

## Folder layout

```text
billing-system/
|- backend/
|- frontend/
|- infra/
|- docs/
|- .gitignore
|- README.md
```

## Backend create-from-scratch

```bash
mkdir -p backend && cd backend
dotnet new sln -n BillingSystem
dotnet new webapi -n BillingSystem.Api --use-controllers
dotnet new xunit -n BillingSystem.Api.Tests
dotnet sln add BillingSystem.Api/BillingSystem.Api.csproj
dotnet sln add BillingSystem.Api.Tests/BillingSystem.Api.Tests.csproj
```

## Add packages

```bash
cd BillingSystem.Api
dotnet add package BCrypt.Net-Next --version 4.2.0
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer --version 9.0.0
dotnet add package Microsoft.AspNetCore.OpenApi --version 9.0.1
dotnet add package MongoDB.Driver --version 3.9.0
dotnet add package QuestPDF --version 2026.7.0
dotnet add package Swashbuckle.AspNetCore --version 6.9.0
```
