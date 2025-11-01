# Google Drive Clone - Backend

Bun + TypeScript + Elysia + SQLite + Drizzle ORM

## Setup

```bash
# Install dependencies
bun install

# Copy environment variables
cp .env.example .env

# Generate database migrations
bun run db:generate

# Push migrations to database
bun run db:push

# Start development server
bun run dev
```

## Scripts

- `bun run dev` - Start development server with hot reload
- `bun run start` - Start production server
- `bun run db:generate` - Generate Drizzle migrations
- `bun run db:push` - Push migrations to database
- `bun run db:studio` - Open Drizzle Studio (database GUI)

## API Documentation

Once running, visit: http://localhost:3000/swagger
