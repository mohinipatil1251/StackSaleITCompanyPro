# ITCompanyPro

A production-ready IT company website: React frontend + ASP.NET Core 8 Web API backend
(Repository Pattern + Service Layer + Clean Architecture) + SQL Server database + Docker
deployment on Render.

This is a **completely separate, new project** — it does not modify or depend on any
previous project.

---

## Architecture

```
React (Vite, Bootstrap 5)
        │  axios + JWT
        ▼
ASP.NET Core Web API
        │
   Controller → Service → Repository → EF Core → SQL Server
```

Layers:
- **ITCompanyPro.Domain** — entities only, no dependencies
- **ITCompanyPro.Application** — DTOs, interfaces, business logic services
- **ITCompanyPro.Infrastructure** — EF Core DbContext, repositories, JWT/password hashing
- **ITCompanyPro.Api** — controllers, Program.cs, configuration only

---

## 1. Local Development Setup

### Prerequisites
- .NET 8 SDK
- Node.js 20+
- SQL Server Express (or SQL Server Developer edition) installed locally, **or** Docker
  (see docker-compose option below)

### Step 1 — Configure the local database connection

Copy the example settings file and fill in your own local values:

```bash
cd backend/ITCompanyPro.Api
cp appsettings.Development.example.json appsettings.Development.json
```

Open `appsettings.Development.json` and set:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost\\SQLEXPRESS;Database=ITCompanyProDb;Trusted_Connection=True;TrustServerCertificate=True;"
  },
  "Jwt": {
    "Key": "<any long random string, 32+ characters>"
  },
  "Admin": {
    "Email": "admin@yourcompany.com",
    "Password": "<a password you choose for the seeded admin account>"
  }
}
```

`Trusted_Connection=True` means **Windows Authentication** — this only affects how the
*application connects to your local SQL Server*, and is completely separate from the
website's own login system (which uses JWT + hashed passwords, see below).

If you'd rather not install SQL Server Express, run `docker-compose up sqlserver` from the
repo root instead — it starts a SQL Server container and the connection string above just
needs `Server=localhost,1433;...;User Id=sa;Password=Your_strong_password123;` in that case.

### Step 2 — Create the database (EF Core migrations)

```bash
cd backend
dotnet tool install --global dotnet-ef   # first time only
dotnet ef migrations add InitialCreate --project ITCompanyPro.Infrastructure --startup-project ITCompanyPro.Api
dotnet ef database update --project ITCompanyPro.Infrastructure --startup-project ITCompanyPro.Api
```

This creates the database and all tables (Users, Roles, ServiceItems, PortfolioProjects,
JobPostings, JobApplications, ContactMessages) from the entity definitions.

### Step 3 — Run the backend

```bash
cd backend/ITCompanyPro.Api
dotnet run
```

API runs at `http://localhost:5000` (Swagger UI at `/swagger` in Development). On first
run, a default Admin user is seeded automatically using the `Admin:Email` / `Admin:Password`
you set in Step 1.

### Step 4 — Run the frontend

```bash
cd frontend
npm install
npm run dev
```

React runs at `http://localhost:5173` and talks to the API via `VITE_API_URL` in
`.env.development` (already set to `http://localhost:5000/api`).

### Step 5 — Use the site

Open `http://localhost:5173`. Admin login is at `/admin/login` using the credentials from
Step 1.

---

## 2. Authentication

- Passwords are hashed with **BCrypt** (`workFactor: 12`) — never stored as plain text.
- Login issues a **JWT** containing the user's role (`Admin` or `User`).
- Admin-only API endpoints are protected with `[Authorize(Roles = "Admin")]`.
- The frontend stores the JWT in `localStorage` and attaches it via an axios interceptor.
- The seeded Admin account is the only way to get admin access initially — there is no
  public "become admin" endpoint.

---

## 3. Production Deployment (Docker + Render)

### Step 1 — Get a production SQL Server

Render does **not** offer a managed SQL Server database (only managed Postgres). Use one of:
- Azure SQL Database (recommended — most compatible, free tier available)
- AWS RDS for SQL Server
- Any VPS with SQL Server installed

Production connections use **SQL Server Authentication** (username/password), not Windows
Authentication — Windows Auth does not work from Linux Docker containers.

### Step 2 — Push this project to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin master
```

(`.gitignore` already excludes `appsettings.Development.json`, `node_modules/`, `bin/`,
`obj/`, and `dist/` — no secrets or build artifacts get committed.)

### Step 3 — Create a Render Web Service

1. Render dashboard → **New → Web Service**
2. Connect your GitHub repo
3. Environment: **Docker** (Render auto-detects the root `Dockerfile`)
4. Under **Environment Variables**, add:

| Key | Value |
|---|---|
| `ConnectionStrings__DefaultConnection` | `Server=<your-sql-host>;Database=ITCompanyProDb;User Id=<user>;Password=<password>;TrustServerCertificate=True;Encrypt=True;` |
| `Jwt__Key` | a long random production secret (different from your local one) |
| `Jwt__Issuer` | `ITCompanyProApi` |
| `Jwt__Audience` | `ITCompanyProClient` |
| `Admin__Email` | your production admin email |
| `Admin__Password` | your production admin password |
| `ASPNETCORE_ENVIRONMENT` | `Production` |

Render automatically provides `PORT` — `Program.cs` already reads it
(`Environment.GetEnvironmentVariable("PORT")`), so no extra config is needed for that.

### Step 4 — Deploy

Render builds the Dockerfile (React build → .NET publish → single runtime image) and
starts the container. On first boot, EF Core migrations apply automatically and the
Admin user is seeded from your environment variables.

Since React is served from the same container (`wwwroot`) as the API, there's only **one**
Render service to manage — no separate frontend hosting, no CORS complexity.

---

## 4. Project Structure

```
ITCompanyPro/
├── backend/
│   ├── ITCompanyPro.Domain/            entities
│   ├── ITCompanyPro.Application/       DTOs, interfaces, services
│   ├── ITCompanyPro.Infrastructure/    EF Core, repositories, JWT/password hashing
│   └── ITCompanyPro.Api/               controllers, Program.cs, appsettings
├── frontend/                           React app (Vite + Bootstrap 5)
├── Dockerfile                          multi-stage: builds React + .NET into one image
├── docker-compose.yml                  local dev only (optional SQL Server container)
└── README.md
```

---

## 5. Responsive Design Notes

- Mobile-first CSS with `clamp()` for fluid typography (no per-breakpoint font overrides needed).
- Bootstrap 5 grid (`col-12 col-md-6 col-lg-3` patterns) for card layouts: 1 column on
  mobile → 2 on tablet → 4 on desktop.
- Bootstrap's built-in `navbar-toggler` provides the mobile hamburger menu.
- `overflow-x: hidden` on `body` plus `max-width: 100%` on all media prevents horizontal
  scrolling.
- All interactive elements have a `min-height: 44px` touch target.
- Manually verified in Chrome DevTools responsive mode at: 320, 375, 414, 768, 1024, 1366,
  1920px.

---

## 6. What's Included vs. What You Should Extend

**Included (working end-to-end):**
- Full CRUD API for Services, Portfolio Projects, Job Postings (admin-only writes)
- Public contact form + job application submission
- JWT auth with seeded admin account
- Responsive React frontend consuming all of the above
- Docker build producing a single deployable image
- Local + production configuration split (no hard-coded secrets anywhere)

**Not included yet (natural next steps, not started to keep this first delivery reviewable):**
- Admin UI screens for creating/editing Services/Projects/Jobs (the API supports it; only
  the read-only dashboard for messages/applications is built)
- Resume file upload (currently takes a URL — add actual file storage, e.g. Azure Blob, if needed)
- Automated tests

Let me know which of these you'd like next.
