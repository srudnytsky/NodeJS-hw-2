# 📋 Announcement Board

A full-stack web application for posting and browsing classified ads, built with Node.js, Express, EJS, and SQLite.

## Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| Runtime      | Node.js v22+                        |
| Framework    | Express 5                           |
| Templates    | EJS                                 |
| Database     | SQLite (via Prisma or node:sqlite)  |
| ORM          | Prisma (see setup below)            |
| Styles       | Custom CSS (dark theme)             |

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start

# Dev mode (auto-restart on file changes)
npm run dev
```

Open in your browser: **http://localhost:3000**

Demo data is seeded automatically on first launch — you'll see 12 real-looking announcements right away.

---

## Project Structure

```
announcement-board/
├── prisma/
│   └── schema.prisma       # Prisma database schema
├── public/
│   └── styles.css          # Global CSS styles
├── views/
│   ├── index.ejs           # Homepage — announcement list
│   ├── announcement.ejs    # Single announcement detail
│   ├── new.ejs             # Create announcement form
│   ├── 404.ejs             # 404 Not Found page
│   └── error.ejs           # 500 Internal Server Error page
├── .env                    # Environment variables
├── .gitignore
├── package.json
├── README.md
└── app.js                  # Main application file
```

---

## Features

- **Homepage** — card grid with search by title, sort by date (newest/oldest), pagination (10 per page)
- **Announcement detail** — full info: title, description, category badge, price, publish date, contacts, delete button
- **Create announcement** — form with both HTML and server-side validation, error messages, value preservation on failure
- **Delete** — JavaScript `fetch` with `DELETE` method + `confirm()` dialog
- **404 / 500** — dedicated error pages for missing routes and server errors

### Announcement Categories

| Value     | Label      |
|-----------|------------|
| `sale`    | 📦 Sale    |
| `service` | 🔧 Services |
| `job`     | 💼 Jobs    |
| `other`   | 📌 Other   |

---

## Setting Up Prisma (Production / Full Setup)

The current `app.js` uses Node's built-in `node:sqlite` module (available in Node.js v22+). If you want to switch to **Prisma** as described in the assignment, follow these steps:

### 1. Install Prisma

```bash
npm install prisma @prisma/client
```

### 2. Configure the schema

The file `prisma/schema.prisma` is already present:

```prisma
generator client {
  provider = "prisma-client-js"
  output   = "../generated/prisma"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

model Announcement {
  id          Int      @id @default(autoincrement())
  title       String
  description String
  price       Float
  category    String   // 'sale', 'service', 'job', 'other'
  contactInfo String
  createdAt   DateTime @default(now())
}
```

The `.env` file sets the database path:

```env
DATABASE_URL="file:./dev.db"
```

### 3. Run the migration

This creates the SQLite database file and generates the `announcements` table:

```bash
npx prisma migrate dev --name init
```

You should see output like:
```
✔ Generated Prisma Client
✔ Applied 1 migration
```

### 4. Generate the Prisma Client

If you ever change `schema.prisma`, regenerate the client:

```bash
npx prisma generate
```

### 5. Use Prisma in `app.js`

Replace the `node:sqlite` imports and helpers with:

```js
import { PrismaClient } from '../generated/prisma/index.js';
const prisma = new PrismaClient();
```

Then use Prisma methods directly — the route code stays identical because the helper was designed to match Prisma's API:

```js
// Find all with filtering, sorting, pagination
const announcements = await prisma.announcement.findMany({
  where: { title: { contains: search, mode: 'insensitive' } },
  orderBy: { createdAt: 'desc' },
  skip: 0,
  take: 10,
});

// Count for pagination
const total = await prisma.announcement.count({ where });

// Find one by ID
const announcement = await prisma.announcement.findUnique({
  where: { id: Number(req.params.id) }
});

// Create
const created = await prisma.announcement.create({
  data: { title, description, price: Number(price), category, contactInfo }
});

// Delete
await prisma.announcement.delete({ where: { id: Number(req.params.id) } });
```

### 6. Prisma Studio (visual DB browser)

```bash
npx prisma studio
```

Opens a web UI at **http://localhost:5555** where you can browse, add, edit, and delete records without writing SQL.

---

## API Routes

| Method | Path                  | Description                      |
|--------|-----------------------|----------------------------------|
| GET    | `/`                   | Homepage — list with search/sort/pagination |
| GET    | `/announcements`      | Show create form                 |
| POST   | `/announcements`      | Submit create form               |
| GET    | `/announcements/:id`  | Announcement detail page         |
| DELETE | `/announcements/:id`  | Delete announcement (returns 204)|

### Query Parameters for `GET /`

| Param    | Default   | Description                       |
|----------|-----------|-----------------------------------|
| `search` | `""`      | Filter by title (case-insensitive)|
| `sort`   | `"newest"`| `"newest"` or `"oldest"`          |
| `page`   | `1`       | Page number (10 items per page)   |

---

## Validation Rules

| Field         | Rules                                      |
|---------------|--------------------------------------------|
| `title`       | Required, 5–100 characters                 |
| `description` | Required, min 10 characters               |
| `price`       | Required, positive number                  |
| `category`    | Required, one of: sale/service/job/other   |
| `contactInfo` | Required, min 5 characters                |

Validation happens on both the client (HTML attributes) and server (Express route handler). Server-side validation is authoritative — it runs regardless of what the browser sends.
