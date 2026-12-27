# Devora

A community platform where people build and grow together: find project partners, share knowledge, get help and request referrals.

**Status:** In development. Release 1 (Team Up) is in progress.

## Features so far

- Signup and login with BCrypt password hashing and JWT
- Profile with bio, weekly hours, links and skills
- React screens for signup, login, home and profile
- Database migrations with Flyway
- CI workflow with GitHub Actions

## Roadmap

- [ ] Release 1, Team Up: projects and join requests
- [ ] Release 2, Share: blogs, comments and endorsements
- [ ] Release 3, Unstuck: help with problems
- [ ] Release 4, Circle: friends and chat
- [ ] Release 5, Refer: job referrals

Still to do before going public: email verification, rate limiting and automated tests.

## Tech stack

| Area | Tools |
|---|---|
| Backend | Java 21, Spring Boot 4, Spring Security, Spring Data JPA, JdbcClient |
| Database | PostgreSQL 18, Flyway |
| Frontend | React, TypeScript, Vite, React Router |
| Tools | Gradle, Docker, Git, GitHub Actions, Postman |

## Project structure

```text
devora/      Spring Boot backend
frontend/    React app
.github/     CI workflow
```

## API

| Method | Path | Login needed |
|---|---|---|
| POST | /api/v1/auth/register | No |
| POST | /api/v1/auth/login | No |
| GET | /api/v1/users/me | Yes |
| GET, PUT | /api/v1/users/me/profile | Yes |

## Run locally

You need JDK 21, Node.js and Docker Desktop.

1. Clone the repository.

```bash
git clone https://github.com/gobigashree/devora.git
cd devora
```

2. Start PostgreSQL with a password of your choice.

```bash
docker run -d --name devora-db -e POSTGRES_PASSWORD=<your-password> -e POSTGRES_DB=devora -p 127.0.0.1:5432:5432 -v devora-data:/var/lib/postgresql postgres:18
```

3. Start the backend (PowerShell). The JWT secret needs at least 32 random characters.

```powershell
cd devora
$env:DB_PASSWORD="<your-password>"
$env:JWT_SECRET="<your-random-secret>"
.\gradlew bootRun
```

On macOS or Linux, use `export NAME="value"` and `./gradlew bootRun`.

4. In a second terminal, from the repository root, start the frontend.

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.
