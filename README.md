# Devora

A community platform where people build and grow together: find project partners, share knowledge, get help and request referrals.

**Status:** In development. Release 1 (Team Up) is in progress.

## Progress

- [x] Spring Boot backend connected to PostgreSQL
- [x] Database migrations with Flyway (`users` table)
- [ ] Signup and login
- [ ] Profiles and skills
- [ ] Projects and join requests

## Roadmap

| Release | Feature |
|---|---|
| 1 | Team Up: find project partners |
| 2 | Share: blogs, comments and endorsements |
| 3 | Unstuck: get help with problems |
| 4 | Circle: friends and chat |
| 5 | Refer: job referrals |

## Tech stack

- **Backend:** Java 21, Spring Boot 4, Spring Data JPA, Spring Security
- **Database:** PostgreSQL 18, Flyway
- **Tools:** Gradle, Docker, Git
- **Planned frontend:** React, TypeScript

## Run locally

You need JDK 21 and Docker Desktop.

1. Clone the repository.

```bash
git clone https://github.com/gobigashree/devora.git
cd devora
```

2. Start PostgreSQL. Replace `<your-password>` with a password of your choice.

```bash
docker run -d --name devora-db -e POSTGRES_PASSWORD=<your-password> -e POSTGRES_DB=devora -p 127.0.0.1:5432:5432 -v devora-data:/var/lib/postgresql postgres:18
```

3. Set the `DB_PASSWORD` environment variable to the same password, then start the app.

PowerShell:

```powershell
cd devora
$env:DB_PASSWORD="<your-password>"
.\gradlew bootRun
```

macOS or Linux:

```bash
cd devora
export DB_PASSWORD="<your-password>"
./gradlew bootRun
```

The app starts at `http://localhost:8080`. Until Devora's own login is built, sign in as `user` with the password printed in the console.
