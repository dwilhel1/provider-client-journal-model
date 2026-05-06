# Provider Client Journal Model

A data modeling exercise built with Node.js, TypeScript, Prisma ORM, and SQLite.

Models providers (e.g. dietitians), their clients, and health journal entries —
demonstrating many-to-many relationships, join table attributes, and ActiveRecord-style queries.

## Data Model

- **Provider** has many clients (through ProviderClient)
- **Client** has many providers (through ProviderClient)
- **ProviderClient** is the join table — it also holds the `plan` (basic or premium) for each enrollment
- **JournalEntry** belongs to a client

## Prerequisites

- Node.js v18+
- Yarn

## Setup

```bash
# Install dependencies
yarn install

# Run migrations (creates the SQLite database)
npx prisma migrate dev

# Seed the database with sample data
npx tsx seed.ts
```

## Running the Queries

```bash
npx tsx queries.ts
```

This runs four queries demonstrating the data model:

1. All clients for a given provider
2. All providers for a given client
3. All journal entries for a given client, sorted by date
4. All journal entries across all clients of a given provider, sorted by date

## Tech Stack

- TypeScript + `tsx`
- Prisma ORM v7 with `better-sqlite3` driver adapter
- SQLite (file-based, no server needed)