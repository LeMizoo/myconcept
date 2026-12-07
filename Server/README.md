# Backend setup

The application uses PostgreSQL. MongoDB remains untouched and is needed only
while importing existing records.

## Local PostgreSQL

Create a database in the running local PostgreSQL service:

```powershell
& 'C:\Program Files\PostgreSQL\17\bin\createdb.exe' -U postgres gestion_reservation
```

Set `DATABASE_URL` in the local `.env` file to the connection URL for that
database. Do not commit `.env`; `.env.example` lists the required variables.

Install dependencies and create the PostgreSQL tables when the backend starts:

```powershell
npm ci
npm start
```

## Import MongoDB data

Keep the existing `MONGO_CONNECT` value in the local `.env` during the import.
Run:

```powershell
npm run db:migrate:mongodb
```

The import preserves MongoDB ObjectIds, inserts or updates matching records in
PostgreSQL, and runs in a transaction. It does not modify or delete MongoDB
data. If a relational reference is missing, PostgreSQL rejects the import and
rolls back that run; resolve the orphaned records before retrying.

## Create the initial admin account

Set `ADMIN_NAME`, `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD` (at least 12
characters) in the local `.env`, then run:

```powershell
npm run db:create-admin
```

The command stores only a bcrypt hash. It creates an active, verified admin and
refuses to promote an existing non-admin account automatically.
