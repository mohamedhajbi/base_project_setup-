# Full-Stack Starter — React · Django REST · PostgreSQL · Docker

> A guided project template for interns. Read this file top-to-bottom before touching any code.

---

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Project Structure](#project-structure)
3. [Prerequisites](#prerequisites)
4. [Getting Started](#getting-started)
5. [Environment Variables](#environment-variables)
6. [Running the Project](#running-the-project)
7. [Useful Docker Commands](#useful-docker-commands)
8. [Backend — Django REST Framework](#backend--django-rest-framework)
9. [Frontend — React (Layer-Based Structure)](#frontend--react-layer-based-structure)
10. [API Reference](#api-reference)
11. [Adding a New Feature (Checklist)](#adding-a-new-feature-checklist)

---

## Architecture Overview

```
Browser (React)  ──HTTP──►  Django REST API  ──SQL──►  PostgreSQL
                                                  │
                                             pgAdmin (GUI)
```

Every service runs in its own **Docker container**. They communicate over a shared
Docker network (`app_network`). You never need to install Python or Node locally.

| Service    | Container name     | Port (host) | Purpose                   |
|------------|--------------------|-------------|---------------------------|
| db         | postgres_db        | 5432        | PostgreSQL database        |
| pgadmin    | pgadmin            | 5050        | Database GUI               |
| backend    | django_backend     | 8000        | REST API (Django)          |
| frontend   | react_frontend     | 3000        | React SPA (dev server)     |

---

## Project Structure

```
project/
├── docker-compose.yml          # Orchestrates all containers
├── .env                        # Secrets & config (never commit this!)
├── .gitignore
│
├── backend/                    # Django REST Framework
│   ├── Dockerfile
│   ├── requirements.txt
│   ├── manage.py
│   ├── config/                 # Django project settings
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   └── apps/
│       └── core/               # Your first Django app (example)
│           ├── models.py       ← define DB tables here
│           ├── serializers.py  ← convert models ↔ JSON
│           ├── views.py        ← API logic
│           └── urls.py         ← URL routing
│
└── frontend/                   # React (Layer-Based Structure)
    ├── Dockerfile
    ├── package.json
    └── src/
        ├── api/                # Axios client + per-resource services
        │   ├── client.js       ← base axios instance (interceptors)
        │   └── itemsService.js ← Item CRUD calls
        ├── assets/             # Images, fonts, icons
        ├── components/         # Reusable UI pieces (one folder per component)
        │   ├── Button/
        │   ├── Navbar/
        │   ├── Footer/
        │   └── ItemCard/
        ├── hooks/              # Custom React hooks (data logic)
        │   └── useItems.js
        ├── layouts/            # Page shells (Navbar + Outlet + Footer)
        │   └── MainLayout.jsx
        ├── pages/              # Route-level components
        │   ├── HomePage.jsx
        │   ├── ItemsPage.jsx
        │   └── NotFoundPage.jsx
        ├── store/              # Global state (Redux / Zustand / Context)
        ├── styles/             # Global CSS
        │   └── global.css
        └── utils/              # Pure helper functions
```

### Why Layer-Based?

Each folder has **one job**:

| Layer        | Contains                                  | Rule                                  |
|--------------|-------------------------------------------|---------------------------------------|
| `api/`       | HTTP calls only                           | No JSX, no business logic             |
| `components/`| Presentational UI                         | No direct API calls                   |
| `hooks/`     | Data fetching + state                     | No JSX                                |
| `layouts/`   | Page shells                               | No business logic                     |
| `pages/`     | Compose hooks + components for one route  | Thin — delegate, don't implement      |
| `utils/`     | Pure functions                            | No side effects, no imports from React |

---

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (includes `docker compose`)
- Git

That's it. No Python, Node, or PostgreSQL installation needed.

---

## Getting Started

```bash
# 1. Clone the repo
git clone <repo-url>
cd project

# 2. Copy and edit the environment file
cp .env .env.local    # optional — docker-compose reads .env by default
# Edit .env and change passwords before your first run

# 3. Build and start everything
docker compose up --build
```

First run takes 3-5 minutes (downloads images, installs packages).
Subsequent starts are fast.

---

## Environment Variables

All variables live in `.env` at the project root. Docker Compose injects them into
every container automatically.

| Variable             | Used by          | Description                        |
|----------------------|------------------|------------------------------------|
| POSTGRES_DB          | db, backend      | Database name                      |
| POSTGRES_USER        | db, backend      | DB username                        |
| POSTGRES_PASSWORD    | db, backend      | DB password                        |
| PGADMIN_EMAIL        | pgadmin          | pgAdmin login email                |
| PGADMIN_PASSWORD     | pgadmin          | pgAdmin login password             |
| SECRET_KEY           | backend          | Django secret key                  |
| DEBUG                | backend          | "True" in dev, "False" in prod     |
| ALLOWED_HOSTS        | backend          | Comma-separated hosts              |
| REACT_APP_API_URL    | frontend         | Full URL of the Django API         |

> ⚠️ **Never commit `.env` to Git.** It's already in `.gitignore`.

---

## Running the Project

```bash
# Start all services (detached mode)
docker compose up -d

# View live logs
docker compose logs -f

# Stop everything
docker compose down
```

Once running, open:

| URL                          | What you see         |
|------------------------------|----------------------|
| http://localhost:3000        | React frontend       |
| http://localhost:8000/api/   | Django API root      |
| http://localhost:8000/admin/ | Django Admin         |
| http://localhost:5050        | pgAdmin GUI          |

### First-time pgAdmin setup

1. Open http://localhost:5050 and log in with `PGADMIN_EMAIL` / `PGADMIN_PASSWORD`.
2. Click **Add New Server**.
3. Name: anything (e.g. `Local`).
4. Connection tab → Host: `db` (Docker service name, not `localhost`).
5. Username / Password: same as `POSTGRES_USER` / `POSTGRES_PASSWORD`.

---

## Useful Docker Commands

```bash
# Rebuild a single service after code changes
docker compose up --build backend

# Run a Django management command
docker compose exec backend python manage.py makemigrations
docker compose exec backend python manage.py migrate
docker compose exec backend python manage.py createsuperuser

# Open a Django shell
docker compose exec backend python manage.py shell

# Open a psql prompt
docker compose exec db psql -U appuser -d appdb

# List running containers
docker ps

# Remove volumes (wipes the DB — use with care)
docker compose down -v
```

---

## Backend — Django REST Framework

### Adding a new app

```bash
# Create the app inside the container
docker compose exec backend python manage.py startapp myapp apps/myapp
```

Then:
1. Add `"apps.myapp"` to `INSTALLED_APPS` in `config/settings.py`.
2. Define your model in `apps/myapp/models.py`.
3. Create a serializer in `apps/myapp/serializers.py`.
4. Write a ViewSet (or APIView) in `apps/myapp/views.py`.
5. Wire up URLs in `apps/myapp/urls.py` and include them in `config/urls.py`.
6. Run `makemigrations` + `migrate`.

### Django REST Framework flow

```
HTTP Request
    ↓
urls.py  (route to view)
    ↓
views.py  (ViewSet / APIView — handles permission, calls serializer)
    ↓
serializers.py  (validate + convert data ↔ Python objects)
    ↓
models.py  (ORM query → PostgreSQL)
    ↓
HTTP Response (JSON)
```

---

## Frontend — React (Layer-Based Structure)

### Adding a new page

1. Create `src/pages/MyPage.jsx` (and `MyPage.module.css`).
2. Add a `<Route>` in `src/App.js`.
3. Add a `<NavLink>` in `src/components/Navbar/Navbar.jsx`.

### Adding a new API resource

1. Create `src/api/myResourceService.js` (copy `itemsService.js` as template).
2. Create `src/hooks/useMyResource.js` (copy `useItems.js` as template).
3. Use the hook inside your page.

### Adding a new component

1. Create `src/components/MyComponent/` folder.
2. Add `MyComponent.jsx` + `MyComponent.module.css`.
3. Export from `MyComponent.jsx` and import wherever needed.

---

## API Reference

Base URL: `http://localhost:8000/api/`

| Method | Endpoint          | Description           |
|--------|-------------------|-----------------------|
| GET    | /health/          | Liveness check        |
| GET    | /items/           | List all items        |
| POST   | /items/           | Create an item        |
| GET    | /items/{id}/      | Get one item          |
| PUT    | /items/{id}/      | Replace an item       |
| PATCH  | /items/{id}/      | Partial update        |
| DELETE | /items/{id}/      | Delete an item        |

Example POST body:
```json
{
  "name": "My first item",
  "description": "Optional description"
}
```

---

## Adding a New Feature (Checklist)

Use this checklist every time you add something end-to-end:

### Backend
- [ ] Model defined in `models.py`
- [ ] Migration created (`makemigrations`) and applied (`migrate`)
- [ ] Serializer written in `serializers.py`
- [ ] View or ViewSet written in `views.py`
- [ ] URL registered in `urls.py`
- [ ] Tested in Django Admin or with curl/Postman

### Frontend
- [ ] API service file created in `src/api/`
- [ ] Custom hook created in `src/hooks/`
- [ ] Component(s) created in `src/components/`
- [ ] Page created in `src/pages/`
- [ ] Route added in `src/App.js`
- [ ] Link added in `Navbar.jsx`
- [ ] Tested in browser
