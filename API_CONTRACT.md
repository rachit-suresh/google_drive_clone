# Google Drive Clone - Complete Blueprint & API Contract

**Version:** 2.0  
**Date:** November 1, 2025  
**Timeline:** 48-Hour Hackathon Sprint  
**Tech Stack:** Bun + TypeScript + Elysia + React + MUI + SQLite  
**Base URL:** `http://localhost:3000/api`

---

## 📋 Table of Contents

### Part 1: Project Overview ✅ (You are here)

1. [Technology Stack](#1-technology-stack)
2. [Project Structure](#2-project-structure)
3. [Setup & Installation](#3-setup--installation)
4. [48-Hour Timeline](#4-48-hour-timeline)

### Part 2: Backend Architecture (See next response)

5. [Database Schema](#5-database-schema-drizzle)
6. [Elysia Routes](#6-elysia-routes-setup)
7. [Auth & Middleware](#7-authentication--middleware)

### Part 3: API Endpoints (Parts 3-4)

8. [All API Endpoints Reference](#8-api-endpoints-reference)

### Part 4: Frontend & Real-time (Part 5)

9. [Component Architecture](#9-component-architecture)
10. [Real-time Features](#10-real-time-features)

---

## 1. Technology Stack

### Backend Stack

- **Runtime**: Bun v1.0.11+
- **Framework**: Elysia v0.8+ (Fastest TypeScript framework)
- **Database**: SQLite (better-sqlite3)
- **ORM**: Drizzle ORM v0.29+
- **Auth**: jsonwebtoken + bcrypt
- **Validation**: TypeBox (Elysia built-in)
- **WebSocket**: @elysiajs/ws
- **API Docs**: @elysiajs/swagger (auto-generated)

**Why This Stack?**

- ⚡ **10x faster** than Express.js (130k req/s vs 15k req/s)
- 🎯 **End-to-end type safety** with Eden Treaty
- 🔌 **Built-in WebSocket** (no socket.io needed)
- 📦 **All-in-one**: Runtime + Package Manager + Bundler
- 🚀 **Hot reload** included
- 💪 **TypeScript-first** (no compilation needed)

### Frontend Stack

- **Framework**: React 18.2+
- **Build Tool**: Vite 5.0+
- **UI Library**: Material-UI (MUI) v5.14+
- **State**: Zustand v4.4+
- **Server State**: @tanstack/react-query v5+
- **File Storage**: Dexie.js v3.2+ (IndexedDB)
- **Routing**: React Router v6+
- **HTTP Client**: Axios v1.6+

**Why This Stack?**

- 🎨 **Material-UI**: Looks exactly like Google Drive
- ⚡ **Vite**: Fastest dev server
- 🗄️ **IndexedDB**: Store actual files in browser (no backend upload!)
- 🎯 **Zustand**: Simplest state management
- 📡 **React Query**: Perfect for server state

---

## 2. Project Structure

```
google-drive-clone/
├── backend/                    # Bun + Elysia
│   ├── src/
│   │   ├── index.ts           # Entry point
│   │   ├── app.ts             # Elysia app
│   │   ├── config/
│   │   │   ├── database.ts    # SQLite connection
│   │   │   └── env.ts         # Environment vars
│   │   ├── db/
│   │   │   ├── schema.ts      # Drizzle schema
│   │   │   ├── index.ts       # DB instance
│   │   │   ├── migrations/    # Auto-generated
│   │   │   └── seed.ts        # 5000+ fake records
│   │   ├── routes/
│   │   │   ├── index.ts       # Combine routes
│   │   │   ├── auth.routes.ts
│   │   │   ├── file.routes.ts
│   │   │   ├── folder.routes.ts
│   │   │   ├── share.routes.ts
│   │   │   ├── search.routes.ts
│   │   │   ├── comment.routes.ts
│   │   │   ├── activity.routes.ts
│   │   │   └── storage.routes.ts
│   │   ├── services/          # Business logic
│   │   ├── middleware/        # Auth, errors, logging
│   │   ├── types/             # TypeScript types
│   │   └── utils/             # Helpers
│   ├── package.json
│   ├── tsconfig.json
│   └── drizzle.config.ts
│
├── frontend/                   # React + Vite + MUI
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── components/
│   │   │   ├── layout/        # Header, Sidebar
│   │   │   ├── files/         # File management UI
│   │   │   ├── folders/       # Folder UI
│   │   │   ├── modals/        # Share, Rename, etc.
│   │   │   ├── sharing/       # Share components
│   │   │   ├── comments/      # Comments UI
│   │   │   ├── collaboration/ # Real-time features
│   │   │   ├── search/        # Search UI
│   │   │   ├── storage/       # Storage analytics
│   │   │   ├── common/        # Reusable
│   │   │   └── auth/          # Login, Register
│   │   ├── pages/             # Route pages
│   │   ├── hooks/             # Custom hooks
│   │   ├── lib/               # API, DB, WebSocket
│   │   ├── store/             # Zustand stores
│   │   ├── types/             # TypeScript types
│   │   └── theme/             # MUI theme
│   ├── package.json
│   └── vite.config.ts
│
└── API_CONTRACT.md            # This file
```

---

## 3. Setup & Installation

### Install Bun

```bash
# macOS/Linux
curl -fsSL https://bun.sh/install | bash

# Windows (use WSL or download from bun.sh)
# Verify
bun --version
```

### Backend Setup

```bash
cd backend

# Install dependencies (Bun is 20x faster than npm)
bun install

# Environment setup
cat > .env << EOF
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
DATABASE_URL=./google_drive.db
PORT=3000
NODE_ENV=development
EOF

# Generate database schema
bun run db:generate

# Apply schema to SQLite
bun run db:push

# Seed 5000+ fake files/folders
bun run db:seed

# Start dev server (hot reload enabled)
bun run dev
```

**Backend runs at**: `http://localhost:3000`

### Frontend Setup

```bash
cd frontend

# Install dependencies
bun install  # or npm install

# Environment setup
cat > .env << EOF
VITE_API_URL=http://localhost:3000/api
VITE_WS_URL=ws://localhost:3000/ws
EOF

# Start dev server
bun run dev
```

**Frontend runs at**: `http://localhost:5173`

### Verify Installation

```bash
# Test backend
curl http://localhost:3000/api/health

# Test WebSocket (install wscat)
bun add -g wscat
wscat -c ws://localhost:3000/ws
```

---

## 4. 48-Hour Timeline

### 🎯 Phase 1: Foundation (Hours 0-8)

#### Hour 0-2: Project Setup ✅

- [ ] Initialize Bun + Elysia backend
- [ ] Initialize Vite + React frontend
- [ ] Setup Drizzle ORM
- [ ] Create folder structure
- [ ] Initialize Git

#### Hour 2-4: Database & Auth ✅

- [ ] Define complete Drizzle schema
- [ ] Generate migrations
- [ ] Implement JWT auth
- [ ] Auth routes (register, login)
- [ ] Auth middleware

#### Hour 4-6: Core Backend APIs ✅

- [ ] File metadata CRUD
- [ ] Folder CRUD
- [ ] Error handling middleware
- [ ] Test with curl/Postman

#### Hour 6-8: Frontend Foundation ✅

- [ ] React Router setup
- [ ] MUI theme (Google Drive colors)
- [ ] Layout (Header, Sidebar)
- [ ] Auth pages (Login, Register)
- [ ] Protected routes

**✅ Deliverable**: Auth working, basic layout

---

### 🚀 Phase 2: Core Features (Hours 8-20)

#### Hour 8-10: File Management UI

- [ ] File list component
- [ ] Grid/List view toggle
- [ ] File type icons
- [ ] Rename, delete actions

#### Hour 10-12: Upload & IndexedDB

- [ ] Dexie.js setup
- [ ] Drag-drop upload
- [ ] Upload progress
- [ ] Store files in IndexedDB
- [ ] Link to backend metadata

#### Hour 12-14: Folder Navigation

- [ ] Folder tree sidebar
- [ ] Breadcrumb navigation
- [ ] Create folder
- [ ] Move files between folders

#### Hour 14-16: Search & Filters

- [ ] Search bar component
- [ ] Backend search endpoint
- [ ] Filter by type, date, owner
- [ ] Search results page

#### Hour 16-18: File Preview

- [ ] Preview modal
- [ ] Image preview
- [ ] PDF preview (iframe)
- [ ] Text preview
- [ ] Download button

#### Hour 18-20: Sharing System

- [ ] Share dialog UI
- [ ] User search
- [ ] Permission selector
- [ ] Share endpoints
- [ ] Shared with me page

**✅ Deliverable**: Functional file system

---

### ⚡ Phase 3: Real-time (Hours 20-32)

#### Hour 20-22: WebSocket

- [ ] Elysia WS plugin
- [ ] Frontend WS client
- [ ] Reconnect logic
- [ ] Event types

#### Hour 22-24: Real-time Collaboration

- [ ] Active users on file
- [ ] File update broadcasts
- [ ] Share notifications
- [ ] React Query invalidation

#### Hour 24-26: Comments

- [ ] Comments UI
- [ ] Backend endpoints
- [ ] Real-time updates
- [ ] Replies

#### Hour 26-28: Special Views

- [ ] Recent files
- [ ] Starred items
- [ ] Trash
- [ ] Restore

#### Hour 28-30: Activity Feed

- [ ] Activity logging
- [ ] Activity UI
- [ ] Filters
- [ ] Real-time

#### Hour 30-32: Storage Analytics

- [ ] Calculate usage
- [ ] Breakdown by type
- [ ] Charts
- [ ] Quota UI

**✅ Deliverable**: Full-featured with real-time

---

### 🎨 Phase 4: Polish (Hours 32-44)

#### Hour 32-34: UI Polish

- [ ] Loading skeletons
- [ ] Empty states
- [ ] Error boundaries
- [ ] Toast notifications
- [ ] Animations

#### Hour 34-36: UX Enhancements

- [ ] Right-click menu
- [ ] Keyboard shortcuts
- [ ] Bulk selection
- [ ] Bulk actions

#### Hour 36-38: Responsive

- [ ] Mobile layout
- [ ] Tablet layout
- [ ] Touch gestures

#### Hour 38-40: Performance

- [ ] React Query caching
- [ ] Virtualized lists
- [ ] Lazy loading
- [ ] Code splitting

#### Hour 40-42: Testing

- [ ] Manual testing
- [ ] Fix critical bugs
- [ ] Edge cases

#### Hour 42-44: Fake Data

- [ ] Generate 5000+ files
- [ ] Realistic folders
- [ ] Multiple users
- [ ] Fake shares

**✅ Deliverable**: Production-ready app

---

### 📝 Phase 5: Documentation (Hours 44-48)

#### Hour 44-46: Docs

- [ ] README with screenshots
- [ ] Setup guide
- [ ] Architecture diagram
- [ ] Feature list

#### Hour 46-47: Demo Video

- [ ] 2-3 minute recording
- [ ] Show all features
- [ ] Highlight real-time
- [ ] Upload to YouTube

#### Hour 47-48: Submit

- [ ] Code cleanup
- [ ] Final testing
- [ ] Deploy (optional)
- [ ] Submit to hackathon

**✅ Deliverable**: Submitted project

---

## Quick Reference: Key Commands

### Backend Development

```bash
# Start dev server
bun run dev

# Generate migration
bun run db:generate

# Apply migration
bun run db:push

# Seed database
bun run db:seed

# Build for production
bun run build

# Start production
bun run start
```

### Frontend Development

```bash
# Start dev server
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview

# Type check
bun run type-check
```

### Common Tasks

```bash
# Install new backend package
cd backend && bun add package-name

# Install new frontend package
cd frontend && bun add package-name

# Test backend API
curl http://localhost:3000/api/health

# Test WebSocket
wscat -c ws://localhost:3000/ws
```

---

## Summary of Part 1

✅ **Tech stack defined**: Bun, Elysia, Drizzle, React, MUI  
✅ **Project structure**: Complete folder tree  
✅ **Setup instructions**: Ready to start coding  
✅ **Timeline**: Hour-by-hour 48-hour plan

---

**📍 Status: Part 1 Complete**

---

---

# PART 2: Backend Architecture & Database

## 5. Database Schema (Drizzle)

### Complete Schema Definition

```typescript
// backend/src/db/schema.ts
import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";
import { sql } from "drizzle-orm";

// ============================================
// USERS TABLE
// ============================================
export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  fullName: text("full_name").notNull(),
  profilePictureUrl: text("profile_picture_url"),
  storageUsed: integer("storage_used").default(0).notNull(), // bytes
  storageQuota: integer("storage_quota").default(15000000000).notNull(), // 15GB
  isActive: integer("is_active", { mode: "boolean" }).default(true).notNull(),
  emailVerified: integer("email_verified", { mode: "boolean" })
    .default(false)
    .notNull(),
  createdAt: text("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: text("updated_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  lastLoginAt: text("last_login_at"),
});

// ============================================
// FOLDERS TABLE
// ============================================
export const folders = sqliteTable("folders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  parentFolderId: integer("parent_folder_id"), // NULL = root
  ownerId: integer("owner_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  color: text("color").default("#1a73e8"), // Google Drive blue
  isStarred: integer("is_starred", { mode: "boolean" })
    .default(false)
    .notNull(),
  isTrashed: integer("is_trashed", { mode: "boolean" })
    .default(false)
    .notNull(),
  trashedAt: text("trashed_at"),
  createdAt: text("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: text("updated_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

// ============================================
// FILES TABLE (Metadata only - actual files in IndexedDB)
// ============================================
export const files = sqliteTable("files", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  originalName: text("original_name").notNull(),
  mimeType: text("mime_type").notNull(),
  size: integer("size").notNull(), // bytes
  folderId: integer("folder_id").references(() => folders.id, {
    onDelete: "set null",
  }),
  ownerId: integer("owner_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  isStarred: integer("is_starred", { mode: "boolean" })
    .default(false)
    .notNull(),
  isTrashed: integer("is_trashed", { mode: "boolean" })
    .default(false)
    .notNull(),
  trashedAt: text("trashed_at"),
  description: text("description"),
  indexeddbKey: text("indexeddb_key").notNull(), // Link to IndexedDB
  thumbnailUrl: text("thumbnail_url"),
  currentVersion: integer("current_version").default(1).notNull(),
  lastModifiedById: integer("last_modified_by_id").references(() => users.id),
  createdAt: text("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: text("updated_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  lastAccessedAt: text("last_accessed_at"),
});

// ============================================
// FILE VERSIONS TABLE
// ============================================
export const fileVersions = sqliteTable("file_versions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fileId: integer("file_id")
    .notNull()
    .references(() => files.id, { onDelete: "cascade" }),
  version: integer("version").notNull(),
  size: integer("size").notNull(),
  indexeddbKey: text("indexeddb_key").notNull(),
  uploadedById: integer("uploaded_by_id")
    .notNull()
    .references(() => users.id),
  uploadedAt: text("uploaded_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  isCurrent: integer("is_current", { mode: "boolean" })
    .default(false)
    .notNull(),
});

// ============================================
// SHARES TABLE
// ============================================
export const shares = sqliteTable("shares", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fileId: integer("file_id").references(() => files.id, {
    onDelete: "cascade",
  }),
  folderId: integer("folder_id").references(() => folders.id, {
    onDelete: "cascade",
  }),
  ownerId: integer("owner_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  sharedWithUserId: integer("shared_with_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  permission: text("permission", {
    enum: ["viewer", "commenter", "editor"],
  }).notNull(),
  sharedAt: text("shared_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: text("updated_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

// ============================================
// SHARE LINKS TABLE
// ============================================
export const shareLinks = sqliteTable("share_links", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  linkId: text("link_id").notNull().unique(), // nanoid
  fileId: integer("file_id").references(() => files.id, {
    onDelete: "cascade",
  }),
  folderId: integer("folder_id").references(() => folders.id, {
    onDelete: "cascade",
  }),
  ownerId: integer("owner_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  permission: text("permission", {
    enum: ["viewer", "commenter", "editor"],
  }).notNull(),
  passwordHash: text("password_hash"),
  expiresAt: text("expires_at"),
  createdAt: text("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  accessCount: integer("access_count").default(0).notNull(),
  lastAccessedAt: text("last_accessed_at"),
});

// ============================================
// COMMENTS TABLE
// ============================================
export const comments = sqliteTable("comments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fileId: integer("file_id")
    .notNull()
    .references(() => files.id, { onDelete: "cascade" }),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  parentCommentId: integer("parent_comment_id").references(() => comments.id, {
    onDelete: "cascade",
  }),
  content: text("content").notNull(),
  isEdited: integer("is_edited", { mode: "boolean" }).default(false).notNull(),
  createdAt: text("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: text("updated_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

// ============================================
// ACTIVITY LOG TABLE
// ============================================
export const activityLog = sqliteTable("activity_log", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  actionType: text("action_type", {
    enum: [
      "upload",
      "edit",
      "share",
      "delete",
      "restore",
      "comment",
      "move",
      "rename",
    ],
  }).notNull(),
  fileId: integer("file_id").references(() => files.id, {
    onDelete: "set null",
  }),
  folderId: integer("folder_id").references(() => folders.id, {
    onDelete: "set null",
  }),
  targetUserId: integer("target_user_id").references(() => users.id, {
    onDelete: "set null",
  }),
  metadata: text("metadata"), // JSON string for additional details
  createdAt: text("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

// ============================================
// STARRED ITEMS TABLE
// ============================================
export const starredItems = sqliteTable("starred_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  fileId: integer("file_id").references(() => files.id, {
    onDelete: "cascade",
  }),
  folderId: integer("folder_id").references(() => folders.id, {
    onDelete: "cascade",
  }),
  starredAt: text("starred_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

// ============================================
// RELATIONS (for Drizzle queries)
// ============================================
export const usersRelations = relations(users, ({ many }) => ({
  files: many(files),
  folders: many(folders),
  comments: many(comments),
  activities: many(activityLog),
}));

export const foldersRelations = relations(folders, ({ one, many }) => ({
  owner: one(users, { fields: [folders.ownerId], references: [users.id] }),
  parent: one(folders, {
    fields: [folders.parentFolderId],
    references: [folders.id],
  }),
  children: many(folders),
  files: many(files),
  shares: many(shares),
}));

export const filesRelations = relations(files, ({ one, many }) => ({
  owner: one(users, { fields: [files.ownerId], references: [users.id] }),
  folder: one(folders, { fields: [files.folderId], references: [folders.id] }),
  versions: many(fileVersions),
  shares: many(shares),
  comments: many(comments),
}));

export const commentsRelations = relations(comments, ({ one, many }) => ({
  user: one(users, { fields: [comments.userId], references: [users.id] }),
  file: one(files, { fields: [comments.fileId], references: [files.id] }),
  parent: one(comments, {
    fields: [comments.parentCommentId],
    references: [comments.id],
  }),
  replies: many(comments),
}));
```

### Drizzle Configuration

```typescript
// backend/drizzle.config.ts
import type { Config } from "drizzle-kit";

export default {
  schema: "./src/db/schema.ts",
  out: "./src/db/migrations",
  driver: "better-sqlite3",
  dbCredentials: {
    url: "./google_drive.db",
  },
} satisfies Config;
```

### Database Instance

```typescript
// backend/src/db/index.ts
import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./schema";

const sqlite = new Database("./google_drive.db");
export const db = drizzle(sqlite, { schema });

// Enable WAL mode for better concurrency
sqlite.pragma("journal_mode = WAL");
```

---

## 6. Elysia Routes Setup

### Main App Setup

```typescript
// backend/src/app.ts
import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { swagger } from "@elysiajs/swagger";
import { ws } from "@elysiajs/ws";

import { authRoutes } from "./routes/auth.routes";
import { userRoutes } from "./routes/user.routes";
import { fileRoutes } from "./routes/file.routes";
import { folderRoutes } from "./routes/folder.routes";
import { shareRoutes } from "./routes/share.routes";
import { searchRoutes } from "./routes/search.routes";
import { commentRoutes } from "./routes/comment.routes";
import { activityRoutes } from "./routes/activity.routes";
import { storageRoutes } from "./routes/storage.routes";
import { trashRoutes } from "./routes/trash.routes";

import { authMiddleware } from "./middleware/auth.middleware";
import { errorMiddleware } from "./middleware/error.middleware";
import { loggerMiddleware } from "./middleware/logger.middleware";

export const app = new Elysia()
  // Plugins
  .use(cors())
  .use(
    swagger({
      documentation: {
        info: {
          title: "Google Drive Clone API",
          version: "2.0.0",
        },
      },
    })
  )
  .use(ws())

  // Global middleware
  .use(loggerMiddleware)
  .use(errorMiddleware)

  // Health check
  .get("/health", () => ({ status: "ok", timestamp: new Date().toISOString() }))

  // API routes (all under /api prefix)
  .group("/api", (app) =>
    app
      .use(authRoutes)
      .use(authMiddleware) // All routes below require auth
      .use(userRoutes)
      .use(fileRoutes)
      .use(folderRoutes)
      .use(shareRoutes)
      .use(searchRoutes)
      .use(commentRoutes)
      .use(activityRoutes)
      .use(storageRoutes)
      .use(trashRoutes)
  )

  // WebSocket endpoint
  .ws("/ws", {
    open(ws) {
      console.log("WebSocket connected:", ws.id);
    },
    message(ws, message) {
      // Handle WebSocket messages (see WebSocket section)
    },
    close(ws) {
      console.log("WebSocket disconnected:", ws.id);
    },
  });
```

### Entry Point

```typescript
// backend/src/index.ts
import { app } from "./app";

const PORT = process.env.PORT || 3000;

app.listen(PORT);

console.log(`
🚀 Server running at http://localhost:${PORT}
📚 API Docs at http://localhost:${PORT}/swagger
🔌 WebSocket at ws://localhost:${PORT}/ws
`);
```

---

## 7. Authentication & Middleware

### Auth Routes

```typescript
// backend/src/routes/auth.routes.ts
import { Elysia, t } from "elysia";
import { authService } from "../services/auth.service";

export const authRoutes = new Elysia({ prefix: "/auth" })
  // Register
  .post(
    "/register",
    async ({ body, set }) => {
      try {
        const user = await authService.register(body);
        set.status = 201;
        return user;
      } catch (error: any) {
        set.status = 400;
        return { error: error.message };
      }
    },
    {
      body: t.Object({
        email: t.String({ format: "email" }),
        password: t.String({ minLength: 8 }),
        fullName: t.String({ minLength: 2 }),
        profilePictureUrl: t.Optional(t.String()),
      }),
    }
  )

  // Login
  .post(
    "/login",
    async ({ body, set }) => {
      try {
        const result = await authService.login(body);
        return result;
      } catch (error: any) {
        set.status = 401;
        return { error: error.message };
      }
    },
    {
      body: t.Object({
        email: t.String({ format: "email" }),
        password: t.String(),
      }),
    }
  )

  // Logout (client-side token removal mainly)
  .post("/logout", () => {
    return { message: "Successfully logged out" };
  })

  // Refresh token
  .post("/refresh", async ({ headers, set }) => {
    try {
      const token = headers.authorization?.split(" ")[1];
      if (!token) throw new Error("No token provided");

      const result = await authService.refresh(token);
      return result;
    } catch (error: any) {
      set.status = 401;
      return { error: error.message };
    }
  });
```

### Auth Service

```typescript
// backend/src/services/auth.service.ts
import { db } from "../db";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";
import { hashPassword, verifyPassword } from "../utils/hash";
import { signToken, verifyToken } from "../utils/jwt";

class AuthService {
  async register(data: {
    email: string;
    password: string;
    fullName: string;
    profilePictureUrl?: string;
  }) {
    // Check if user exists
    const existing = await db.query.users.findFirst({
      where: eq(users.email, data.email),
    });

    if (existing) {
      throw new Error("Email already registered");
    }

    // Hash password
    const passwordHash = await hashPassword(data.password);

    // Create user
    const [user] = await db
      .insert(users)
      .values({
        email: data.email,
        passwordHash,
        fullName: data.fullName,
        profilePictureUrl: data.profilePictureUrl,
      })
      .returning();

    // Remove password from response
    const { passwordHash: _, ...userWithoutPassword } = user;

    return userWithoutPassword;
  }

  async login(data: { email: string; password: string }) {
    // Find user
    const user = await db.query.users.findFirst({
      where: eq(users.email, data.email),
    });

    if (!user) {
      throw new Error("Invalid credentials");
    }

    // Verify password
    const valid = await verifyPassword(data.password, user.passwordHash);
    if (!valid) {
      throw new Error("Invalid credentials");
    }

    // Update last login
    await db
      .update(users)
      .set({ lastLoginAt: new Date().toISOString() })
      .where(eq(users.id, user.id));

    // Generate JWT
    const token = signToken({ userId: user.id, email: user.email });

    // Return user and token
    const { passwordHash: _, ...userWithoutPassword } = user;

    return {
      accessToken: token,
      tokenType: "bearer",
      expiresIn: 3600, // 1 hour
      user: userWithoutPassword,
    };
  }

  async refresh(token: string) {
    const payload = verifyToken(token);

    // Generate new token
    const newToken = signToken({
      userId: payload.userId,
      email: payload.email,
    });

    return {
      accessToken: newToken,
      tokenType: "bearer",
      expiresIn: 3600,
    };
  }
}

export const authService = new AuthService();
```

### Auth Middleware

```typescript
// backend/src/middleware/auth.middleware.ts
import { Elysia } from "elysia";
import { verifyToken } from "../utils/jwt";
import { db } from "../db";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";

export const authMiddleware = new Elysia().derive(async ({ headers, set }) => {
  // Extract token from Authorization header
  const authHeader = headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    set.status = 401;
    throw new Error("Unauthorized: No token provided");
  }

  const token = authHeader.split(" ")[1];

  try {
    // Verify JWT
    const payload = verifyToken(token);

    // Get user from database
    const user = await db.query.users.findFirst({
      where: eq(users.id, payload.userId),
    });

    if (!user) {
      set.status = 401;
      throw new Error("Unauthorized: User not found");
    }

    // Attach user to context
    return {
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
      },
    };
  } catch (error) {
    set.status = 401;
    throw new Error("Unauthorized: Invalid token");
  }
});
```

### JWT Utilities

```typescript
// backend/src/utils/jwt.ts
import jwt from "jsonwebtoken";

const JWT_SECRET =
  process.env.JWT_SECRET || "your-secret-key-change-in-production";
const JWT_EXPIRES_IN = "1h";

export function signToken(payload: { userId: number; email: string }) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string): { userId: number; email: string } {
  return jwt.verify(token, JWT_SECRET) as { userId: number; email: string };
}
```

### Password Hashing

```typescript
// backend/src/utils/hash.ts
import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
```

### Error Middleware

```typescript
// backend/src/middleware/error.middleware.ts
import { Elysia } from "elysia";

export const errorMiddleware = new Elysia().onError(({ code, error, set }) => {
  console.error("Error:", error);

  if (code === "NOT_FOUND") {
    set.status = 404;
    return { error: "Not found" };
  }

  if (code === "VALIDATION") {
    set.status = 400;
    return { error: "Validation error", details: error.message };
  }

  set.status = 500;
  return { error: "Internal server error" };
});
```

### Logger Middleware

```typescript
// backend/src/middleware/logger.middleware.ts
import { Elysia } from "elysia";

export const loggerMiddleware = new Elysia()
  .onRequest(({ request }) => {
    console.log(`${request.method} ${request.url}`);
  })
  .onResponse(({ request, set }) => {
    console.log(`${request.method} ${request.url} - ${set.status}`);
  });
```

---

## 8. WebSocket Implementation

### WebSocket Service

```typescript
// backend/src/services/websocket.service.ts
import type { ServerWebSocket } from "bun";

interface ConnectedUser {
  ws: ServerWebSocket;
  userId: number;
  email: string;
}

class WebSocketService {
  private connections = new Map<string, ConnectedUser>();
  private fileSubscriptions = new Map<number, Set<string>>(); // fileId -> Set of wsIds

  // Register new connection
  connect(ws: ServerWebSocket, userId: number, email: string) {
    const wsId = (ws as any).id;
    this.connections.set(wsId, { ws, userId, email });
    console.log(`User ${email} connected (${this.connections.size} total)`);
  }

  // Remove connection
  disconnect(ws: ServerWebSocket) {
    const wsId = (ws as any).id;
    const user = this.connections.get(wsId);

    if (user) {
      // Remove from all file subscriptions
      for (const [fileId, subscribers] of this.fileSubscriptions.entries()) {
        subscribers.delete(wsId);
        if (subscribers.size === 0) {
          this.fileSubscriptions.delete(fileId);
        }
      }

      this.connections.delete(wsId);
      console.log(
        `User ${user.email} disconnected (${this.connections.size} remaining)`
      );
    }
  }

  // Subscribe to file updates
  subscribeToFile(ws: ServerWebSocket, fileId: number) {
    const wsId = (ws as any).id;

    if (!this.fileSubscriptions.has(fileId)) {
      this.fileSubscriptions.set(fileId, new Set());
    }

    this.fileSubscriptions.get(fileId)!.add(wsId);

    // Send current active users
    const activeUsers = this.getActiveUsersOnFile(fileId);
    ws.send(
      JSON.stringify({
        event: "active_users",
        data: { fileId, users: activeUsers },
      })
    );
  }

  // Unsubscribe from file
  unsubscribeFromFile(ws: ServerWebSocket, fileId: number) {
    const wsId = (ws as any).id;
    const subscribers = this.fileSubscriptions.get(fileId);

    if (subscribers) {
      subscribers.delete(wsId);
      if (subscribers.size === 0) {
        this.fileSubscriptions.delete(fileId);
      }
    }
  }

  // Get active users viewing a file
  getActiveUsersOnFile(fileId: number) {
    const subscribers = this.fileSubscriptions.get(fileId);
    if (!subscribers) return [];

    return Array.from(subscribers)
      .map((wsId) => this.connections.get(wsId))
      .filter(Boolean)
      .map((user) => ({ id: user!.userId, email: user!.email }));
  }

  // Broadcast to all users viewing a file
  broadcastToFile(fileId: number, event: any, excludeWsId?: string) {
    const subscribers = this.fileSubscriptions.get(fileId);
    if (!subscribers) return;

    const message = JSON.stringify(event);

    for (const wsId of subscribers) {
      if (wsId === excludeWsId) continue;

      const user = this.connections.get(wsId);
      if (user) {
        user.ws.send(message);
      }
    }
  }

  // Send to specific user
  sendToUser(userId: number, event: any) {
    for (const user of this.connections.values()) {
      if (user.userId === userId) {
        user.ws.send(JSON.stringify(event));
      }
    }
  }

  // Broadcast to all connected users
  broadcast(event: any) {
    const message = JSON.stringify(event);
    for (const user of this.connections.values()) {
      user.ws.send(message);
    }
  }
}

export const wsService = new WebSocketService();
```

### WebSocket Handler

```typescript
// backend/src/app.ts (WebSocket part)
import { wsService } from './services/websocket.service'
import { verifyToken } from './utils/jwt'

// In your Elysia app:
.ws('/ws', {
  open(ws) {
    // Extract token from query params
    const url = new URL((ws as any).data.url, 'http://localhost')
    const token = url.searchParams.get('token')

    if (!token) {
      ws.close(1008, 'No token provided')
      return
    }

    try {
      const payload = verifyToken(token)
      wsService.connect(ws as any, payload.userId, payload.email)
    } catch (error) {
      ws.close(1008, 'Invalid token')
    }
  },

  message(ws, message: any) {
    try {
      const data = typeof message === 'string' ? JSON.parse(message) : message

      switch (data.event) {
        case 'subscribe':
          if (data.data.type === 'file') {
            wsService.subscribeToFile(ws as any, data.data.id)
          }
          break

        case 'unsubscribe':
          if (data.data.type === 'file') {
            wsService.unsubscribeFromFile(ws as any, data.data.id)
          }
          break

        case 'file_viewing':
          // User started viewing file
          wsService.broadcastToFile(data.data.file_id, {
            event: 'user_viewing',
            data: { fileId: data.data.file_id },
          })
          break

        default:
          console.log('Unknown event:', data.event)
      }
    } catch (error) {
      console.error('WebSocket message error:', error)
    }
  },

  close(ws) {
    wsService.disconnect(ws as any)
  },
})
```

### WebSocket Event Types

```typescript
// backend/src/types/ws.types.ts
export type WebSocketEvent =
  | { event: "subscribe"; data: { type: "file" | "folder"; id: number } }
  | { event: "unsubscribe"; data: { type: "file" | "folder"; id: number } }
  | { event: "file_viewing"; data: { file_id: number } }
  | {
      event: "file_updated";
      data: { file_id: number; name: string; updated_by: any };
    }
  | {
      event: "file_shared";
      data: { file_id: number; shared_with_user_id: number };
    }
  | {
      event: "comment_added";
      data: { comment_id: number; file_id: number; user: any };
    }
  | { event: "active_users"; data: { file_id: number; users: any[] } };
```

---

## Summary of Part 2

✅ **Complete database schema** with Drizzle ORM  
✅ **Elysia app structure** with all routes  
✅ **Authentication system** (JWT + bcrypt)  
✅ **Auth middleware** for protected routes  
✅ **WebSocket service** for real-time features  
✅ **Error & logging middleware**

---

**📍 Status: Part 2 Complete**

---

---

# PART 3: Complete API Endpoint Reference

## 9. User Routes

### Get Current User Profile

```http
GET /api/users/me
Authorization: Bearer {token}
```

**Response:**

```json
{
  "id": 1,
  "email": "user@example.com",
  "fullName": "John Doe",
  "profilePictureUrl": "https://...",
  "storageUsed": 1234567890,
  "storageQuota": 15000000000,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Update User Profile

```http
PATCH /api/users/me
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**

```json
{
  "fullName": "Jane Doe",
  "profilePictureUrl": "https://..."
}
```

---

## 10. File Routes

### Upload File Metadata

```http
POST /api/files
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "document.pdf",
  "originalName": "document.pdf",
  "mimeType": "application/pdf",
  "size": 1024000,
  "folderId": 5,
  "indexeddbKey": "file_abc123",
  "description": "Important document"
}
```

**Response:**

```json
{
  "id": 42,
  "name": "document.pdf",
  "originalName": "document.pdf",
  "mimeType": "application/pdf",
  "size": 1024000,
  "folderId": 5,
  "ownerId": 1,
  "isStarred": false,
  "isTrashed": false,
  "indexeddbKey": "file_abc123",
  "currentVersion": 1,
  "createdAt": "2024-01-01T12:00:00.000Z",
  "updatedAt": "2024-01-01T12:00:00.000Z"
}
```

### List Files

```http
GET /api/files?folderId={folderId}&page={page}&limit={limit}&sortBy={field}&order={asc|desc}
Authorization: Bearer {token}
```

**Query Parameters:**

- `folderId` (optional): Filter by folder (null = root)
- `page` (default: 1): Page number
- `limit` (default: 50): Items per page
- `sortBy` (default: "updatedAt"): Field to sort by
- `order` (default: "desc"): Sort direction
- `starred` (optional): Filter starred files
- `trashed` (optional): Filter trashed files

**Response:**

```json
{
  "files": [
    {
      "id": 42,
      "name": "document.pdf",
      "mimeType": "application/pdf",
      "size": 1024000,
      "owner": {
        "id": 1,
        "email": "user@example.com",
        "fullName": "John Doe"
      },
      "isStarred": false,
      "isTrashed": false,
      "createdAt": "2024-01-01T12:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 123,
    "totalPages": 3
  }
}
```

### Get File Details

```http
GET /api/files/{fileId}
Authorization: Bearer {token}
```

**Response:**

```json
{
  "id": 42,
  "name": "document.pdf",
  "originalName": "document.pdf",
  "mimeType": "application/pdf",
  "size": 1024000,
  "folderId": 5,
  "owner": {
    "id": 1,
    "email": "user@example.com",
    "fullName": "John Doe"
  },
  "isStarred": false,
  "isTrashed": false,
  "description": "Important document",
  "indexeddbKey": "file_abc123",
  "currentVersion": 2,
  "lastModifiedBy": {
    "id": 2,
    "fullName": "Jane Smith"
  },
  "createdAt": "2024-01-01T12:00:00.000Z",
  "updatedAt": "2024-01-02T14:30:00.000Z",
  "lastAccessedAt": "2024-01-03T09:15:00.000Z"
}
```

### Update File Metadata

```http
PATCH /api/files/{fileId}
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "renamed-document.pdf",
  "description": "Updated description",
  "folderId": 7
}
```

### Move File to Folder

```http
POST /api/files/{fileId}/move
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**

```json
{
  "folderId": 10
}
```

### Copy File

```http
POST /api/files/{fileId}/copy
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "document (copy).pdf",
  "folderId": 5
}
```

**Response:**

```json
{
  "id": 43,
  "name": "document (copy).pdf",
  "originalName": "document.pdf",
  "mimeType": "application/pdf",
  "size": 1024000,
  "folderId": 5,
  "ownerId": 1,
  "indexeddbKey": "file_xyz789",
  "createdAt": "2024-01-03T10:00:00.000Z"
}
```

### Star/Unstar File

```http
POST /api/files/{fileId}/star
DELETE /api/files/{fileId}/star
Authorization: Bearer {token}
```

**Response:**

```json
{
  "isStarred": true
}
```

### Delete File (Move to Trash)

```http
DELETE /api/files/{fileId}
Authorization: Bearer {token}
```

**Response:**

```json
{
  "message": "File moved to trash",
  "isTrashed": true,
  "trashedAt": "2024-01-03T11:00:00.000Z"
}
```

### Get File Versions

```http
GET /api/files/{fileId}/versions
Authorization: Bearer {token}
```

**Response:**

```json
{
  "versions": [
    {
      "id": 1,
      "version": 2,
      "size": 1025000,
      "indexeddbKey": "file_v2_abc123",
      "uploadedBy": {
        "id": 1,
        "fullName": "John Doe"
      },
      "uploadedAt": "2024-01-02T14:30:00.000Z",
      "isCurrent": true
    },
    {
      "id": 2,
      "version": 1,
      "size": 1024000,
      "indexeddbKey": "file_v1_abc123",
      "uploadedBy": {
        "id": 1,
        "fullName": "John Doe"
      },
      "uploadedAt": "2024-01-01T12:00:00.000Z",
      "isCurrent": false
    }
  ]
}
```

---

## 11. Folder Routes

### Create Folder

```http
POST /api/folders
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "My Documents",
  "parentFolderId": null,
  "color": "#1a73e8"
}
```

**Response:**

```json
{
  "id": 5,
  "name": "My Documents",
  "parentFolderId": null,
  "ownerId": 1,
  "color": "#1a73e8",
  "isStarred": false,
  "isTrashed": false,
  "createdAt": "2024-01-01T12:00:00.000Z"
}
```

### List Folders

```http
GET /api/folders?parentFolderId={parentId}&page={page}&limit={limit}
Authorization: Bearer {token}
```

**Query Parameters:**

- `parentFolderId` (optional): Filter by parent folder (null = root)
- `page` (default: 1): Page number
- `limit` (default: 50): Items per page

**Response:**

```json
{
  "folders": [
    {
      "id": 5,
      "name": "My Documents",
      "parentFolderId": null,
      "owner": {
        "id": 1,
        "fullName": "John Doe"
      },
      "color": "#1a73e8",
      "isStarred": false,
      "createdAt": "2024-01-01T12:00:00.000Z",
      "fileCount": 15,
      "folderCount": 3
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 10,
    "totalPages": 1
  }
}
```

### Get Folder Details

```http
GET /api/folders/{folderId}
Authorization: Bearer {token}
```

**Response:**

```json
{
  "id": 5,
  "name": "My Documents",
  "parentFolderId": null,
  "owner": {
    "id": 1,
    "fullName": "John Doe"
  },
  "color": "#1a73e8",
  "isStarred": false,
  "isTrashed": false,
  "createdAt": "2024-01-01T12:00:00.000Z",
  "updatedAt": "2024-01-02T10:00:00.000Z",
  "path": [
    { "id": null, "name": "My Drive" },
    { "id": 5, "name": "My Documents" }
  ],
  "totalSize": 50000000,
  "fileCount": 15,
  "folderCount": 3
}
```

### Update Folder

```http
PATCH /api/folders/{folderId}
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "Work Documents",
  "color": "#f44336"
}
```

### Move Folder

```http
POST /api/folders/{folderId}/move
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**

```json
{
  "parentFolderId": 10
}
```

### Delete Folder (Move to Trash)

```http
DELETE /api/folders/{folderId}
Authorization: Bearer {token}
```

**Response:**

```json
{
  "message": "Folder and contents moved to trash",
  "isTrashed": true,
  "trashedAt": "2024-01-03T11:00:00.000Z"
}
```

---

## 12. Share Routes

### Share File/Folder with User

```http
POST /api/shares
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**

```json
{
  "fileId": 42,
  "folderId": null,
  "sharedWithUserId": 5,
  "permission": "editor"
}
```

**Response:**

```json
{
  "id": 10,
  "fileId": 42,
  "folderId": null,
  "ownerId": 1,
  "sharedWithUser": {
    "id": 5,
    "email": "colleague@example.com",
    "fullName": "Jane Smith"
  },
  "permission": "editor",
  "sharedAt": "2024-01-03T14:00:00.000Z"
}
```

### List Shares for File/Folder

```http
GET /api/shares?fileId={fileId}&folderId={folderId}
Authorization: Bearer {token}
```

**Response:**

```json
{
  "shares": [
    {
      "id": 10,
      "sharedWithUser": {
        "id": 5,
        "email": "colleague@example.com",
        "fullName": "Jane Smith",
        "profilePictureUrl": "https://..."
      },
      "permission": "editor",
      "sharedAt": "2024-01-03T14:00:00.000Z"
    }
  ]
}
```

### Update Share Permission

```http
PATCH /api/shares/{shareId}
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**

```json
{
  "permission": "viewer"
}
```

### Remove Share

```http
DELETE /api/shares/{shareId}
Authorization: Bearer {token}
```

### Create Share Link

```http
POST /api/shares/links
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**

```json
{
  "fileId": 42,
  "folderId": null,
  "permission": "viewer",
  "password": "secret123",
  "expiresAt": "2024-12-31T23:59:59.000Z"
}
```

**Response:**

```json
{
  "id": 15,
  "linkId": "abc123xyz",
  "url": "http://localhost:3000/share/abc123xyz",
  "permission": "viewer",
  "expiresAt": "2024-12-31T23:59:59.000Z",
  "createdAt": "2024-01-03T14:30:00.000Z"
}
```

### Get Share Link Details

```http
GET /api/shares/links/{linkId}
```

**Response:**

```json
{
  "linkId": "abc123xyz",
  "file": {
    "id": 42,
    "name": "document.pdf",
    "mimeType": "application/pdf",
    "size": 1024000
  },
  "owner": {
    "fullName": "John Doe"
  },
  "permission": "viewer",
  "requiresPassword": true,
  "expiresAt": "2024-12-31T23:59:59.000Z"
}
```

### Access Share Link with Password

```http
POST /api/shares/links/{linkId}/access
Content-Type: application/json
```

**Request Body:**

```json
{
  "password": "secret123"
}
```

### Get Files Shared With Me

```http
GET /api/shares/shared-with-me?page={page}&limit={limit}
Authorization: Bearer {token}
```

**Response:**

```json
{
  "items": [
    {
      "id": 10,
      "file": {
        "id": 42,
        "name": "document.pdf",
        "mimeType": "application/pdf",
        "size": 1024000
      },
      "owner": {
        "id": 1,
        "fullName": "John Doe",
        "email": "john@example.com"
      },
      "permission": "editor",
      "sharedAt": "2024-01-03T14:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 23,
    "totalPages": 1
  }
}
```

---

## 13. Search Routes

### Global Search

```http
GET /api/search?q={query}&type={type}&mimeType={mime}&page={page}&limit={limit}
Authorization: Bearer {token}
```

**Query Parameters:**

- `q` (required): Search query
- `type` (optional): "file" | "folder" | "all" (default: "all")
- `mimeType` (optional): Filter by MIME type
- `owner` (optional): Filter by owner email
- `sharedWith` (optional): Filter by shared with user
- `starred` (optional): Filter starred items
- `page` (default: 1): Page number
- `limit` (default: 50): Items per page

**Response:**

```json
{
  "results": {
    "files": [
      {
        "id": 42,
        "name": "document.pdf",
        "mimeType": "application/pdf",
        "size": 1024000,
        "owner": {
          "id": 1,
          "fullName": "John Doe"
        },
        "folder": {
          "id": 5,
          "name": "My Documents"
        },
        "updatedAt": "2024-01-02T14:30:00.000Z",
        "matchType": "name"
      }
    ],
    "folders": [
      {
        "id": 5,
        "name": "My Documents",
        "owner": {
          "id": 1,
          "fullName": "John Doe"
        },
        "fileCount": 15,
        "updatedAt": "2024-01-02T10:00:00.000Z"
      }
    ]
  },
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 35,
    "totalPages": 1
  }
}
```

### Get Recent Files

```http
GET /api/search/recent?limit={limit}
Authorization: Bearer {token}
```

**Response:**

```json
{
  "files": [
    {
      "id": 42,
      "name": "document.pdf",
      "mimeType": "application/pdf",
      "size": 1024000,
      "lastAccessedAt": "2024-01-03T09:15:00.000Z",
      "updatedAt": "2024-01-02T14:30:00.000Z"
    }
  ]
}
```

### Get Starred Items

```http
GET /api/search/starred?page={page}&limit={limit}
Authorization: Bearer {token}
```

**Response:**

```json
{
  "items": [
    {
      "type": "file",
      "file": {
        "id": 42,
        "name": "document.pdf",
        "mimeType": "application/pdf",
        "size": 1024000
      },
      "starredAt": "2024-01-02T10:00:00.000Z"
    },
    {
      "type": "folder",
      "folder": {
        "id": 5,
        "name": "My Documents",
        "color": "#1a73e8"
      },
      "starredAt": "2024-01-01T15:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 12,
    "totalPages": 1
  }
}
```

---

## 14. Comment Routes

### Add Comment to File

```http
POST /api/comments
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**

```json
{
  "fileId": 42,
  "content": "This looks great!",
  "parentCommentId": null
}
```

**Response:**

```json
{
  "id": 100,
  "fileId": 42,
  "user": {
    "id": 1,
    "fullName": "John Doe",
    "email": "john@example.com",
    "profilePictureUrl": "https://..."
  },
  "parentCommentId": null,
  "content": "This looks great!",
  "isEdited": false,
  "createdAt": "2024-01-03T15:00:00.000Z"
}
```

### List Comments for File

```http
GET /api/comments?fileId={fileId}
Authorization: Bearer {token}
```

**Response:**

```json
{
  "comments": [
    {
      "id": 100,
      "user": {
        "id": 1,
        "fullName": "John Doe",
        "profilePictureUrl": "https://..."
      },
      "content": "This looks great!",
      "isEdited": false,
      "createdAt": "2024-01-03T15:00:00.000Z",
      "replies": [
        {
          "id": 101,
          "user": {
            "id": 2,
            "fullName": "Jane Smith"
          },
          "content": "Thanks!",
          "createdAt": "2024-01-03T15:05:00.000Z"
        }
      ]
    }
  ]
}
```

### Update Comment

```http
PATCH /api/comments/{commentId}
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**

```json
{
  "content": "Updated comment text"
}
```

### Delete Comment

```http
DELETE /api/comments/{commentId}
Authorization: Bearer {token}
```

---

## 15. Activity Routes

### Get Activity Log

```http
GET /api/activity?fileId={fileId}&folderId={folderId}&page={page}&limit={limit}
Authorization: Bearer {token}
```

**Query Parameters:**

- `fileId` (optional): Filter by file
- `folderId` (optional): Filter by folder
- `actionType` (optional): Filter by action type
- `page` (default: 1): Page number
- `limit` (default: 50): Items per page

**Response:**

```json
{
  "activities": [
    {
      "id": 200,
      "user": {
        "id": 1,
        "fullName": "John Doe",
        "email": "john@example.com"
      },
      "actionType": "share",
      "file": {
        "id": 42,
        "name": "document.pdf"
      },
      "targetUser": {
        "id": 5,
        "fullName": "Jane Smith"
      },
      "metadata": {
        "permission": "editor"
      },
      "createdAt": "2024-01-03T14:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 87,
    "totalPages": 2
  }
}
```

---

## 16. Storage Routes

### Get Storage Stats

```http
GET /api/storage/stats
Authorization: Bearer {token}
```

**Response:**

```json
{
  "used": 5234567890,
  "quota": 15000000000,
  "usagePercent": 34.9,
  "breakdown": {
    "documents": 1234567890,
    "images": 2000000000,
    "videos": 1500000000,
    "other": 500000000
  },
  "fileCount": 245,
  "largestFiles": [
    {
      "id": 88,
      "name": "video.mp4",
      "size": 500000000,
      "mimeType": "video/mp4"
    }
  ]
}
```

---

## 17. Trash Routes

### List Trashed Items

```http
GET /api/trash?page={page}&limit={limit}
Authorization: Bearer {token}
```

**Response:**

```json
{
  "items": [
    {
      "type": "file",
      "file": {
        "id": 42,
        "name": "document.pdf",
        "mimeType": "application/pdf",
        "size": 1024000,
        "trashedAt": "2024-01-03T11:00:00.000Z"
      }
    },
    {
      "type": "folder",
      "folder": {
        "id": 5,
        "name": "Old Documents",
        "fileCount": 15,
        "trashedAt": "2024-01-02T10:00:00.000Z"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 8,
    "totalPages": 1
  }
}
```

### Restore from Trash

```http
POST /api/trash/{itemId}/restore
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**

```json
{
  "type": "file"
}
```

**Response:**

```json
{
  "message": "File restored successfully",
  "item": {
    "id": 42,
    "name": "document.pdf",
    "isTrashed": false
  }
}
```

### Permanently Delete

```http
DELETE /api/trash/{itemId}
Authorization: Bearer {token}
Query: type={file|folder}
```

**Response:**

```json
{
  "message": "File permanently deleted"
}
```

### Empty Trash

```http
DELETE /api/trash
Authorization: Bearer {token}
```

**Response:**

```json
{
  "message": "Trash emptied",
  "deletedCount": 8
}
```

---

## Summary of Part 3

✅ **Complete API endpoint reference** for all routes  
✅ **Request/response examples** with real JSON  
✅ **Query parameters** for filtering and pagination  
✅ **All CRUD operations** documented  
✅ **File operations**: upload, download, move, copy, star, trash  
✅ **Folder operations**: create, list, move, delete  
✅ **Sharing**: user shares, share links, permissions  
✅ **Search**: global search, recent, starred  
✅ **Comments**: add, list, edit, delete with replies  
✅ **Activity log**: track all user actions  
✅ **Storage**: analytics and breakdown  
✅ **Trash**: list, restore, permanent delete

---

**📍 Status: Part 3 Complete**

---

---

# PART 4: Frontend Architecture

## 18. Material-UI Theme Configuration

### Google Drive Theme

```typescript
// frontend/src/theme/mui-theme.ts
import { createTheme } from "@mui/material/styles";

export const googleDriveTheme = createTheme({
  palette: {
    primary: {
      main: "#1a73e8", // Google Drive blue
      light: "#4285f4",
      dark: "#1557b0",
      contrastText: "#fff",
    },
    secondary: {
      main: "#34a853", // Google green
      light: "#5bb974",
      dark: "#0d652d",
    },
    error: {
      main: "#ea4335", // Google red
    },
    warning: {
      main: "#fbbc04", // Google yellow
    },
    info: {
      main: "#4285f4", // Google blue
    },
    background: {
      default: "#f1f3f4",
      paper: "#ffffff",
    },
    text: {
      primary: "#202124",
      secondary: "#5f6368",
    },
    divider: "#dadce0",
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: "2rem",
      fontWeight: 500,
    },
    h2: {
      fontSize: "1.5rem",
      fontWeight: 500,
    },
    h3: {
      fontSize: "1.25rem",
      fontWeight: 500,
    },
    body1: {
      fontSize: "0.875rem",
    },
    body2: {
      fontSize: "0.8125rem",
    },
    button: {
      textTransform: "none", // Google uses sentence case
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          padding: "8px 24px",
        },
        contained: {
          boxShadow: "none",
          "&:hover": {
            boxShadow:
              "0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)",
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: "50%",
          "&:hover": {
            backgroundColor: "rgba(60,64,67,.08)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow:
            "0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)",
          borderRadius: 8,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            "&:hover fieldset": {
              borderColor: "#1a73e8",
            },
          },
        },
      },
    },
  },
});
```

---

## 19. State Management

### Zustand Stores

#### Auth Store

```typescript
// frontend/src/store/authStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  id: number;
  email: string;
  fullName: string;
  profilePictureUrl?: string;
  storageUsed: number;
  storageQuota: number;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
  setToken: (token: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      isAuthenticated: false,

      login: async (email, password) => {
        const response = await fetch("http://localhost:3000/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        if (!response.ok) throw new Error("Login failed");

        const data = await response.json();
        set({
          user: data.user,
          accessToken: data.accessToken,
          isAuthenticated: true,
        });
      },

      logout: () => {
        set({
          user: null,
          accessToken: null,
          isAuthenticated: false,
        });
      },

      setUser: (user) => set({ user }),
      setToken: (token) => set({ accessToken: token, isAuthenticated: true }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
```

#### Files Store

```typescript
// frontend/src/store/filesStore.ts
import { create } from "zustand";

interface File {
  id: number;
  name: string;
  mimeType: string;
  size: number;
  folderId: number | null;
  isStarred: boolean;
  isTrashed: boolean;
  createdAt: string;
  updatedAt: string;
}

interface FilesState {
  files: File[];
  selectedFiles: number[];
  viewMode: "list" | "grid";
  sortBy: "name" | "updatedAt" | "size";
  sortOrder: "asc" | "desc";

  setFiles: (files: File[]) => void;
  addFile: (file: File) => void;
  updateFile: (id: number, updates: Partial<File>) => void;
  removeFile: (id: number) => void;
  toggleSelectFile: (id: number) => void;
  selectAllFiles: () => void;
  clearSelection: () => void;
  setViewMode: (mode: "list" | "grid") => void;
  setSortBy: (field: "name" | "updatedAt" | "size") => void;
  toggleSortOrder: () => void;
}

export const useFilesStore = create<FilesState>((set) => ({
  files: [],
  selectedFiles: [],
  viewMode: "list",
  sortBy: "updatedAt",
  sortOrder: "desc",

  setFiles: (files) => set({ files }),

  addFile: (file) =>
    set((state) => ({
      files: [...state.files, file],
    })),

  updateFile: (id, updates) =>
    set((state) => ({
      files: state.files.map((f) => (f.id === id ? { ...f, ...updates } : f)),
    })),

  removeFile: (id) =>
    set((state) => ({
      files: state.files.filter((f) => f.id !== id),
      selectedFiles: state.selectedFiles.filter((fid) => fid !== id),
    })),

  toggleSelectFile: (id) =>
    set((state) => ({
      selectedFiles: state.selectedFiles.includes(id)
        ? state.selectedFiles.filter((fid) => fid !== id)
        : [...state.selectedFiles, id],
    })),

  selectAllFiles: () =>
    set((state) => ({
      selectedFiles: state.files.map((f) => f.id),
    })),

  clearSelection: () => set({ selectedFiles: [] }),

  setViewMode: (mode) => set({ viewMode: mode }),

  setSortBy: (field) => set({ sortBy: field }),

  toggleSortOrder: () =>
    set((state) => ({
      sortOrder: state.sortOrder === "asc" ? "desc" : "asc",
    })),
}));
```

#### UI Store

```typescript
// frontend/src/store/uiStore.ts
import { create } from "zustand";

interface UIState {
  isSidebarOpen: boolean;
  currentModal: string | null;
  modalData: any;
  uploadProgress: Record<string, number>;
  notifications: Array<{
    id: string;
    type: "success" | "error" | "info" | "warning";
    message: string;
  }>;

  toggleSidebar: () => void;
  openModal: (modal: string, data?: any) => void;
  closeModal: () => void;
  setUploadProgress: (fileId: string, progress: number) => void;
  addNotification: (type: string, message: string) => void;
  removeNotification: (id: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: true,
  currentModal: null,
  modalData: null,
  uploadProgress: {},
  notifications: [],

  toggleSidebar: () =>
    set((state) => ({
      isSidebarOpen: !state.isSidebarOpen,
    })),

  openModal: (modal, data) =>
    set({
      currentModal: modal,
      modalData: data,
    }),

  closeModal: () =>
    set({
      currentModal: null,
      modalData: null,
    }),

  setUploadProgress: (fileId, progress) =>
    set((state) => ({
      uploadProgress: { ...state.uploadProgress, [fileId]: progress },
    })),

  addNotification: (type: any, message) =>
    set((state) => ({
      notifications: [
        ...state.notifications,
        { id: Date.now().toString(), type, message },
      ],
    })),

  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
}));
```

#### Presence Store (Real-time)

```typescript
// frontend/src/store/presenceStore.ts
import { create } from "zustand";

interface ActiveUser {
  id: number;
  email: string;
  fullName: string;
  color: string;
}

interface PresenceState {
  activeUsers: Record<number, ActiveUser[]>; // fileId -> users
  setActiveUsers: (fileId: number, users: ActiveUser[]) => void;
  addActiveUser: (fileId: number, user: ActiveUser) => void;
  removeActiveUser: (fileId: number, userId: number) => void;
}

export const usePresenceStore = create<PresenceState>((set) => ({
  activeUsers: {},

  setActiveUsers: (fileId, users) =>
    set((state) => ({
      activeUsers: { ...state.activeUsers, [fileId]: users },
    })),

  addActiveUser: (fileId, user) =>
    set((state) => {
      const current = state.activeUsers[fileId] || [];
      return {
        activeUsers: {
          ...state.activeUsers,
          [fileId]: [...current, user],
        },
      };
    }),

  removeActiveUser: (fileId, userId) =>
    set((state) => {
      const current = state.activeUsers[fileId] || [];
      return {
        activeUsers: {
          ...state.activeUsers,
          [fileId]: current.filter((u) => u.id !== userId),
        },
      };
    }),
}));
```

---

## 20. IndexedDB with Dexie.js

### Database Schema

```typescript
// frontend/src/lib/db.ts
import Dexie, { Table } from "dexie";

export interface FileBlob {
  id: string; // indexeddbKey
  fileId: number; // SQLite file ID
  blob: Blob;
  uploadedAt: Date;
}

export class GoogleDriveDB extends Dexie {
  fileBlobs!: Table<FileBlob>;

  constructor() {
    super("GoogleDriveDB");

    this.version(1).stores({
      fileBlobs: "id, fileId, uploadedAt",
    });
  }
}

export const db = new GoogleDriveDB();
```

### File Operations

```typescript
// frontend/src/lib/fileStorage.ts
import { db } from "./db";
import { nanoid } from "nanoid";

export class FileStorage {
  // Save file to IndexedDB
  static async saveFile(file: File, fileId: number): Promise<string> {
    const indexeddbKey = nanoid();

    await db.fileBlobs.add({
      id: indexeddbKey,
      fileId,
      blob: file,
      uploadedAt: new Date(),
    });

    return indexeddbKey;
  }

  // Get file from IndexedDB
  static async getFile(indexeddbKey: string): Promise<Blob | undefined> {
    const fileBlob = await db.fileBlobs.get(indexeddbKey);
    return fileBlob?.blob;
  }

  // Delete file from IndexedDB
  static async deleteFile(indexeddbKey: string): Promise<void> {
    await db.fileBlobs.delete(indexeddbKey);
  }

  // Get all files for a specific fileId
  static async getFileVersions(fileId: number): Promise<FileBlob[]> {
    return db.fileBlobs.where("fileId").equals(fileId).toArray();
  }

  // Create download URL for file
  static createDownloadUrl(blob: Blob): string {
    return URL.createObjectURL(blob);
  }

  // Cleanup old versions (keep only last 5)
  static async cleanupOldVersions(fileId: number): Promise<void> {
    const versions = await db.fileBlobs
      .where("fileId")
      .equals(fileId)
      .sortBy("uploadedAt");

    if (versions.length > 5) {
      const toDelete = versions.slice(0, versions.length - 5);
      await Promise.all(toDelete.map((v) => db.fileBlobs.delete(v.id)));
    }
  }

  // Get total storage used in IndexedDB
  static async getTotalStorageUsed(): Promise<number> {
    const all = await db.fileBlobs.toArray();
    return all.reduce((sum, item) => sum + item.blob.size, 0);
  }
}
```

---

## 21. WebSocket Client

### WebSocket Hook

```typescript
// frontend/src/hooks/useWebSocket.ts
import { useEffect, useRef, useCallback } from "react";
import { useAuthStore } from "../store/authStore";
import { usePresenceStore } from "../store/presenceStore";

export function useWebSocket() {
  const ws = useRef<WebSocket | null>(null);
  const { accessToken } = useAuthStore();
  const { setActiveUsers } = usePresenceStore();

  const connect = useCallback(() => {
    if (!accessToken) return;

    ws.current = new WebSocket(`ws://localhost:3000/ws?token=${accessToken}`);

    ws.current.onopen = () => {
      console.log("WebSocket connected");
    };

    ws.current.onmessage = (event) => {
      const message = JSON.parse(event.data);

      switch (message.event) {
        case "active_users":
          setActiveUsers(message.data.fileId, message.data.users);
          break;

        case "file_updated":
          // Trigger React Query invalidation
          console.log("File updated:", message.data);
          break;

        case "file_shared":
          // Show notification
          console.log("File shared with you:", message.data);
          break;

        case "comment_added":
          // Update comments
          console.log("New comment:", message.data);
          break;

        default:
          console.log("Unknown event:", message.event);
      }
    };

    ws.current.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    ws.current.onclose = () => {
      console.log("WebSocket disconnected");
      // Attempt reconnect after 3 seconds
      setTimeout(connect, 3000);
    };
  }, [accessToken, setActiveUsers]);

  const disconnect = useCallback(() => {
    if (ws.current) {
      ws.current.close();
      ws.current = null;
    }
  }, []);

  const send = useCallback((event: string, data: any) => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({ event, data }));
    }
  }, []);

  const subscribeToFile = useCallback(
    (fileId: number) => {
      send("subscribe", { type: "file", id: fileId });
    },
    [send]
  );

  const unsubscribeFromFile = useCallback(
    (fileId: number) => {
      send("unsubscribe", { type: "file", id: fileId });
    },
    [send]
  );

  useEffect(() => {
    connect();
    return () => disconnect();
  }, [connect, disconnect]);

  return {
    isConnected: ws.current?.readyState === WebSocket.OPEN,
    send,
    subscribeToFile,
    unsubscribeFromFile,
  };
}
```

---

## 22. React Query Setup

### API Client

```typescript
// frontend/src/lib/api.ts
import axios from "axios";
import { useAuthStore } from "../store/authStore";

export const apiClient = axios.create({
  baseURL: "http://localhost:3000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired, logout
      useAuthStore.getState().logout();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
```

### Custom Hooks

```typescript
// frontend/src/hooks/useFiles.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "../lib/api";
import { FileStorage } from "../lib/fileStorage";

export function useFiles(folderId?: number) {
  return useQuery({
    queryKey: ["files", folderId],
    queryFn: async () => {
      const { data } = await apiClient.get("/files", {
        params: { folderId },
      });
      return data;
    },
  });
}

export function useUploadFile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      file,
      folderId,
    }: {
      file: File;
      folderId?: number;
    }) => {
      // Save to IndexedDB first
      const indexeddbKey = await FileStorage.saveFile(file, 0);

      // Send metadata to backend
      const { data } = await apiClient.post("/files", {
        name: file.name,
        originalName: file.name,
        mimeType: file.type,
        size: file.size,
        folderId,
        indexeddbKey,
      });

      // Update IndexedDB with real file ID
      await FileStorage.saveFile(file, data.id);

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["files"] });
    },
  });
}

export function useDeleteFile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (fileId: number) => {
      const { data } = await apiClient.delete(`/files/${fileId}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["files"] });
    },
  });
}

export function useStarFile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ fileId, star }: { fileId: number; star: boolean }) => {
      if (star) {
        return apiClient.post(`/files/${fileId}/star`);
      } else {
        return apiClient.delete(`/files/${fileId}/star`);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["files"] });
    },
  });
}
```

---

## 23. Key Components

### File List Component

```typescript
// frontend/src/components/files/FileList.tsx
import {
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  Checkbox,
} from "@mui/material";
import { InsertDriveFile, Star, MoreVert } from "@mui/icons-material";
import { useFiles } from "../../hooks/useFiles";
import { useFilesStore } from "../../store/filesStore";
import { formatBytes, formatDate } from "../../utils/format";

export function FileList({ folderId }: { folderId?: number }) {
  const { data, isLoading } = useFiles(folderId);
  const { selectedFiles, toggleSelectFile } = useFilesStore();

  if (isLoading) return <div>Loading...</div>;

  return (
    <List>
      {data?.files.map((file: any) => (
        <ListItem
          key={file.id}
          secondaryAction={
            <IconButton edge="end">
              <MoreVert />
            </IconButton>
          }
        >
          <Checkbox
            checked={selectedFiles.includes(file.id)}
            onChange={() => toggleSelectFile(file.id)}
          />
          <ListItemIcon>
            <InsertDriveFile />
          </ListItemIcon>
          <ListItemText
            primary={file.name}
            secondary={`${formatBytes(file.size)} • ${formatDate(
              file.updatedAt
            )}`}
          />
          {file.isStarred && <Star color="warning" />}
        </ListItem>
      ))}
    </List>
  );
}
```

### File Upload Component

```typescript
// frontend/src/components/files/FileUpload.tsx
import { Box, Button, LinearProgress, Typography } from "@mui/material";
import { CloudUpload } from "@mui/icons-material";
import { useUploadFile } from "../../hooks/useFiles";
import { useState } from "react";

export function FileUpload({ folderId }: { folderId?: number }) {
  const [uploading, setUploading] = useState(false);
  const uploadFile = useUploadFile();

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploading(true);

    try {
      for (const file of files) {
        await uploadFile.mutateAsync({ file, folderId });
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <Box>
      <input
        type="file"
        multiple
        id="file-upload"
        style={{ display: "none" }}
        onChange={handleFileSelect}
      />
      <label htmlFor="file-upload">
        <Button
          variant="contained"
          component="span"
          startIcon={<CloudUpload />}
          disabled={uploading}
        >
          Upload Files
        </Button>
      </label>

      {uploading && (
        <Box sx={{ mt: 2 }}>
          <LinearProgress />
          <Typography variant="caption">Uploading...</Typography>
        </Box>
      )}
    </Box>
  );
}
```

### Share Modal Component

```typescript
// frontend/src/components/modals/ShareModal.tsx
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  Button,
  Box,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "../../lib/api";

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  fileId: number;
}

export function ShareModal({ open, onClose, fileId }: ShareModalProps) {
  const [email, setEmail] = useState("");
  const [permission, setPermission] = useState("viewer");
  const queryClient = useQueryClient();

  const { data: shares } = useQuery({
    queryKey: ["shares", fileId],
    queryFn: () =>
      apiClient.get(`/shares?fileId=${fileId}`).then((r) => r.data),
  });

  const shareMutation = useMutation({
    mutationFn: async () => {
      // Find user by email first
      const { data: user } = await apiClient.get(
        `/users/search?email=${email}`
      );

      return apiClient.post("/shares", {
        fileId,
        sharedWithUserId: user.id,
        permission,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shares", fileId] });
      setEmail("");
    },
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Share File</DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
          <TextField
            fullWidth
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Select
            value={permission}
            onChange={(e) => setPermission(e.target.value)}
          >
            <MenuItem value="viewer">Viewer</MenuItem>
            <MenuItem value="commenter">Commenter</MenuItem>
            <MenuItem value="editor">Editor</MenuItem>
          </Select>
          <Button onClick={() => shareMutation.mutate()}>Share</Button>
        </Box>

        <List>
          {shares?.shares.map((share: any) => (
            <ListItem key={share.id}>
              <ListItemAvatar>
                <Avatar src={share.sharedWithUser.profilePictureUrl}>
                  {share.sharedWithUser.fullName[0]}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={share.sharedWithUser.fullName}
                secondary={share.sharedWithUser.email}
              />
              <Select value={share.permission} size="small">
                <MenuItem value="viewer">Viewer</MenuItem>
                <MenuItem value="commenter">Commenter</MenuItem>
                <MenuItem value="editor">Editor</MenuItem>
              </Select>
            </ListItem>
          ))}
        </List>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
```

---

## Summary of Part 4

✅ **Material-UI theme** matching Google Drive design  
✅ **Zustand stores** for auth, files, UI, and presence  
✅ **IndexedDB integration** with Dexie.js for file storage  
✅ **WebSocket client** with auto-reconnect  
✅ **React Query setup** with API client and interceptors  
✅ **Custom hooks** for files, folders, upload, etc.  
✅ **Key components** examples (FileList, FileUpload, ShareModal)

---

**📍 Status: Part 4 Complete**

---

---

# PART 5: Implementation Guide & Best Practices (FINAL)

## 24. Additional Key Components

### Header Component with Search

```typescript
// frontend/src/components/layout/Header.tsx
import {
  AppBar,
  Toolbar,
  IconButton,
  InputBase,
  Avatar,
  Box,
  Badge,
} from "@mui/material";
import {
  Menu,
  Search,
  Settings,
  Notifications,
  Help,
} from "@mui/icons-material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useUIStore } from "../../store/uiStore";

export function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { toggleSidebar } = useUIStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <AppBar position="sticky" color="default" elevation={0}>
      <Toolbar>
        <IconButton edge="start" onClick={toggleSidebar}>
          <Menu />
        </IconButton>

        <Box sx={{ display: "flex", alignItems: "center", ml: 2 }}>
          <img src="/drive-logo.svg" alt="Drive" height="40" />
        </Box>

        <Box
          component="form"
          onSubmit={handleSearch}
          sx={{
            flex: 1,
            mx: 4,
            display: "flex",
            alignItems: "center",
            backgroundColor: "#f1f3f4",
            borderRadius: 2,
            px: 2,
            py: 1,
          }}
        >
          <Search sx={{ color: "#5f6368", mr: 1 }} />
          <InputBase
            placeholder="Search in Drive"
            fullWidth
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </Box>

        <IconButton>
          <Help />
        </IconButton>
        <IconButton>
          <Settings />
        </IconButton>
        <IconButton>
          <Badge badgeContent={3} color="error">
            <Notifications />
          </Badge>
        </IconButton>
        <IconButton sx={{ ml: 1 }}>
          <Avatar src={user?.profilePictureUrl} sx={{ width: 32, height: 32 }}>
            {user?.fullName[0]}
          </Avatar>
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
```

### Sidebar Navigation

```typescript
// frontend/src/components/layout/Sidebar.tsx
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  LinearProgress,
  Typography,
} from "@mui/material";
import {
  CloudQueue,
  Folder,
  People,
  Schedule,
  Star,
  Delete,
  Storage,
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useUIStore } from "../../store/uiStore";
import { formatBytes } from "../../utils/format";

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuthStore();
  const { isSidebarOpen } = useUIStore();

  const storagePercent = user
    ? (user.storageUsed / user.storageQuota) * 100
    : 0;

  const menuItems = [
    { label: "My Drive", icon: <Folder />, path: "/" },
    { label: "Shared with me", icon: <People />, path: "/shared" },
    { label: "Recent", icon: <Schedule />, path: "/recent" },
    { label: "Starred", icon: <Star />, path: "/starred" },
    { label: "Trash", icon: <Delete />, path: "/trash" },
  ];

  return (
    <Drawer
      variant="persistent"
      open={isSidebarOpen}
      sx={{
        width: 240,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 240,
          boxSizing: "border-box",
          top: 64,
          borderRight: "1px solid #dadce0",
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.path}
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
              sx={{ borderRadius: 2 }}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>

        <Divider sx={{ my: 2 }} />

        <ListItemButton
          onClick={() => navigate("/storage")}
          sx={{ borderRadius: 2 }}
        >
          <ListItemIcon>
            <Storage />
          </ListItemIcon>
          <ListItemText primary="Storage" />
        </ListItemButton>

        <Box sx={{ mt: 2, px: 2 }}>
          <LinearProgress
            variant="determinate"
            value={Math.min(storagePercent, 100)}
            sx={{ height: 8, borderRadius: 1 }}
          />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
            {formatBytes(user?.storageUsed || 0)} of{" "}
            {formatBytes(user?.storageQuota || 0)} used
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
}
```

### Context Menu Component

```typescript
// frontend/src/components/common/ContextMenu.tsx
import {
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";
import {
  GetApp,
  DriveFileRenameOutline,
  Star,
  ContentCopy,
  DriveFileMove,
  PersonAdd,
  Delete,
  Info,
} from "@mui/icons-material";

interface ContextMenuProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
  onAction: (action: string) => void;
  fileId: number;
}

export function ContextMenu({
  anchorEl,
  open,
  onClose,
  onAction,
  fileId,
}: ContextMenuProps) {
  const handleAction = (action: string) => {
    onAction(action);
    onClose();
  };

  return (
    <Menu anchorEl={anchorEl} open={open} onClose={onClose}>
      <MenuItem onClick={() => handleAction("download")}>
        <ListItemIcon>
          <GetApp fontSize="small" />
        </ListItemIcon>
        <ListItemText>Download</ListItemText>
      </MenuItem>

      <MenuItem onClick={() => handleAction("rename")}>
        <ListItemIcon>
          <DriveFileRenameOutline fontSize="small" />
        </ListItemIcon>
        <ListItemText>Rename</ListItemText>
      </MenuItem>

      <MenuItem onClick={() => handleAction("star")}>
        <ListItemIcon>
          <Star fontSize="small" />
        </ListItemIcon>
        <ListItemText>Add to starred</ListItemText>
      </MenuItem>

      <Divider />

      <MenuItem onClick={() => handleAction("copy")}>
        <ListItemIcon>
          <ContentCopy fontSize="small" />
        </ListItemIcon>
        <ListItemText>Make a copy</ListItemText>
      </MenuItem>

      <MenuItem onClick={() => handleAction("move")}>
        <ListItemIcon>
          <DriveFileMove fontSize="small" />
        </ListItemIcon>
        <ListItemText>Move to</ListItemText>
      </MenuItem>

      <MenuItem onClick={() => handleAction("share")}>
        <ListItemIcon>
          <PersonAdd fontSize="small" />
        </ListItemIcon>
        <ListItemText>Share</ListItemText>
      </MenuItem>

      <Divider />

      <MenuItem onClick={() => handleAction("details")}>
        <ListItemIcon>
          <Info fontSize="small" />
        </ListItemIcon>
        <ListItemText>File information</ListItemText>
      </MenuItem>

      <MenuItem onClick={() => handleAction("delete")}>
        <ListItemIcon>
          <Delete fontSize="small" />
        </ListItemIcon>
        <ListItemText>Move to trash</ListItemText>
      </MenuItem>
    </Menu>
  );
}
```

### Active Users Indicator

```typescript
// frontend/src/components/collaboration/ActiveUsers.tsx
import { AvatarGroup, Avatar, Tooltip, Box } from "@mui/material";
import { usePresenceStore } from "../../store/presenceStore";

interface ActiveUsersProps {
  fileId: number;
}

export function ActiveUsers({ fileId }: ActiveUsersProps) {
  const { activeUsers } = usePresenceStore();
  const users = activeUsers[fileId] || [];

  if (users.length === 0) return null;

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <AvatarGroup
        max={4}
        sx={{ "& .MuiAvatar-root": { width: 32, height: 32 } }}
      >
        {users.map((user) => (
          <Tooltip key={user.id} title={user.fullName}>
            <Avatar
              sx={{
                bgcolor: user.color,
                border: `2px solid ${user.color}`,
              }}
            >
              {user.fullName[0]}
            </Avatar>
          </Tooltip>
        ))}
      </AvatarGroup>
      {users.length > 0 && (
        <span style={{ fontSize: 12, color: "#5f6368" }}>
          {users.length} viewing
        </span>
      )}
    </Box>
  );
}
```

---

## 25. Error Handling Patterns

### Global Error Boundary

```typescript
// frontend/src/components/ErrorBoundary.tsx
import React, { Component, ErrorInfo, ReactNode } from "react";
import { Box, Button, Typography, Container } from "@mui/material";
import { ErrorOutline } from "@mui/icons-material";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <Container maxWidth="sm">
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "100vh",
              textAlign: "center",
            }}
          >
            <ErrorOutline sx={{ fontSize: 64, color: "error.main", mb: 2 }} />
            <Typography variant="h4" gutterBottom>
              Something went wrong
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              {this.state.error?.message || "An unexpected error occurred"}
            </Typography>
            <Button
              variant="contained"
              onClick={() => window.location.reload()}
            >
              Reload Page
            </Button>
          </Box>
        </Container>
      );
    }

    return this.props.children;
  }
}
```

### API Error Handler

```typescript
// frontend/src/utils/errorHandler.ts
import { AxiosError } from "axios";
import { useUIStore } from "../store/uiStore";

export function handleApiError(error: unknown) {
  const { addNotification } = useUIStore.getState();

  if (error instanceof AxiosError) {
    const message = error.response?.data?.error || error.message;

    switch (error.response?.status) {
      case 400:
        addNotification("error", `Invalid request: ${message}`);
        break;
      case 401:
        addNotification("error", "Session expired. Please login again.");
        break;
      case 403:
        addNotification(
          "error",
          "You do not have permission to perform this action."
        );
        break;
      case 404:
        addNotification("error", "Resource not found.");
        break;
      case 413:
        addNotification("error", "File is too large.");
        break;
      case 500:
        addNotification("error", "Server error. Please try again later.");
        break;
      default:
        addNotification("error", message);
    }
  } else if (error instanceof Error) {
    addNotification("error", error.message);
  } else {
    addNotification("error", "An unexpected error occurred.");
  }
}
```

---

## 26. Testing Strategy

### Unit Tests Example (Vitest)

```typescript
// frontend/src/store/__tests__/filesStore.test.ts
import { describe, it, expect, beforeEach } from "vitest";
import { useFilesStore } from "../filesStore";

describe("Files Store", () => {
  beforeEach(() => {
    useFilesStore.setState({ files: [], selectedFiles: [] });
  });

  it("should add a file", () => {
    const { addFile, files } = useFilesStore.getState();

    addFile({
      id: 1,
      name: "test.pdf",
      mimeType: "application/pdf",
      size: 1024,
      folderId: null,
      isStarred: false,
      isTrashed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    expect(useFilesStore.getState().files).toHaveLength(1);
    expect(useFilesStore.getState().files[0].name).toBe("test.pdf");
  });

  it("should toggle file selection", () => {
    const { setFiles, toggleSelectFile, selectedFiles } =
      useFilesStore.getState();

    setFiles([
      {
        id: 1,
        name: "test.pdf",
        mimeType: "application/pdf",
        size: 1024,
        folderId: null,
        isStarred: false,
        isTrashed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]);

    toggleSelectFile(1);
    expect(useFilesStore.getState().selectedFiles).toContain(1);

    toggleSelectFile(1);
    expect(useFilesStore.getState().selectedFiles).not.toContain(1);
  });
});
```

### Integration Test Example

```typescript
// frontend/src/hooks/__tests__/useFiles.test.tsx
import { describe, it, expect, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFiles } from "../useFiles";
import { apiClient } from "../../lib/api";

vi.mock("../../lib/api");

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });
  return ({ children }: any) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe("useFiles Hook", () => {
  it("should fetch files successfully", async () => {
    const mockFiles = {
      files: [{ id: 1, name: "test.pdf", mimeType: "application/pdf" }],
      pagination: { page: 1, limit: 50, total: 1 },
    };

    vi.mocked(apiClient.get).mockResolvedValue({ data: mockFiles });

    const { result } = renderHook(() => useFiles(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toEqual(mockFiles);
  });
});
```

---

## 27. Performance Optimization

### Virtual Scrolling for Large Lists

```typescript
// frontend/src/components/files/VirtualFileList.tsx
import { FixedSizeList } from "react-window";
import { ListItem, ListItemIcon, ListItemText } from "@mui/material";
import { InsertDriveFile } from "@mui/icons-material";
import { useFiles } from "../../hooks/useFiles";

export function VirtualFileList({ folderId }: { folderId?: number }) {
  const { data } = useFiles(folderId);
  const files = data?.files || [];

  const Row = ({ index, style }: any) => {
    const file = files[index];

    return (
      <ListItem style={style} key={file.id}>
        <ListItemIcon>
          <InsertDriveFile />
        </ListItemIcon>
        <ListItemText primary={file.name} secondary={file.mimeType} />
      </ListItem>
    );
  };

  return (
    <FixedSizeList
      height={600}
      itemCount={files.length}
      itemSize={64}
      width="100%"
    >
      {Row}
    </FixedSizeList>
  );
}
```

### Debounced Search

```typescript
// frontend/src/hooks/useDebounce.ts
import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Usage in search component
function SearchComponent() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);

  const { data } = useQuery({
    queryKey: ["search", debouncedQuery],
    queryFn: () => apiClient.get(`/search?q=${debouncedQuery}`),
    enabled: debouncedQuery.length > 0,
  });

  return <input value={query} onChange={(e) => setQuery(e.target.value)} />;
}
```

### Lazy Loading Components

```typescript
// frontend/src/App.tsx
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CircularProgress, Box } from "@mui/material";

const Home = lazy(() => import("./pages/Home"));
const SharedWithMe = lazy(() => import("./pages/SharedWithMe"));
const Starred = lazy(() => import("./pages/Starred"));
const Trash = lazy(() => import("./pages/Trash"));

function LoadingFallback() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <CircularProgress />
    </Box>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shared" element={<SharedWithMe />} />
          <Route path="/starred" element={<Starred />} />
          <Route path="/trash" element={<Trash />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

---

## 28. Mock Data Generation

### Faker.js Integration

```typescript
// frontend/src/lib/mock-data.ts
import { faker } from "@faker-js/faker";

export function generateMockFiles(count: number = 100) {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: faker.system.fileName(),
    originalName: faker.system.fileName(),
    mimeType: faker.system.mimeType(),
    size: faker.number.int({ min: 1024, max: 10000000 }),
    folderId: faker.helpers.maybe(() => faker.number.int({ min: 1, max: 20 })),
    ownerId: 1,
    isStarred: faker.datatype.boolean(0.2),
    isTrashed: faker.datatype.boolean(0.05),
    indexeddbKey: faker.string.nanoid(),
    currentVersion: 1,
    createdAt: faker.date.past().toISOString(),
    updatedAt: faker.date.recent().toISOString(),
    lastAccessedAt: faker.date.recent().toISOString(),
  }));
}

export function generateMockFolders(count: number = 20) {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: faker.system.directoryPath().split("/").pop() || "Folder",
    parentFolderId: faker.helpers.maybe(() =>
      faker.number.int({ min: 1, max: 5 })
    ),
    ownerId: 1,
    color: faker.color.rgb(),
    isStarred: faker.datatype.boolean(0.15),
    isTrashed: false,
    createdAt: faker.date.past().toISOString(),
    updatedAt: faker.date.recent().toISOString(),
  }));
}

export function generateMockUsers(count: number = 50) {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    email: faker.internet.email(),
    fullName: faker.person.fullName(),
    profilePictureUrl: faker.image.avatar(),
    storageUsed: faker.number.int({ min: 100000000, max: 5000000000 }),
    storageQuota: 15000000000,
    isActive: true,
    emailVerified: true,
    createdAt: faker.date.past().toISOString(),
    updatedAt: faker.date.recent().toISOString(),
  }));
}
```

---

## 29. Deployment Guide

### Backend Deployment

```bash
# Build backend
cd backend
bun install
bun run drizzle-kit generate:sqlite
bun run drizzle-kit push:sqlite

# Set environment variables
export JWT_SECRET=your-production-secret
export PORT=3000

# Run in production
bun run src/index.ts
```

### Frontend Deployment

```bash
# Build frontend
cd frontend
npm install
npm run build

# Output will be in frontend/dist
# Deploy to Vercel/Netlify/etc
```

### Docker Setup (Optional)

```dockerfile
# backend/Dockerfile
FROM oven/bun:1.0.11

WORKDIR /app

COPY package.json bun.lockb ./
RUN bun install

COPY . .

EXPOSE 3000

CMD ["bun", "run", "src/index.ts"]
```

```yaml
# docker-compose.yml
version: "3.8"

services:
  backend:
    build: ./backend
    ports:
      - "3000:3000"
    volumes:
      - ./backend/google_drive.db:/app/google_drive.db
    environment:
      - JWT_SECRET=your-secret-key
      - PORT=3000

  frontend:
    build: ./frontend
    ports:
      - "5173:5173"
    depends_on:
      - backend
```

---

## 30. Quick Start Commands

### Development Setup

```bash
# Backend
cd backend
bun install
bun run drizzle-kit generate:sqlite
bun run drizzle-kit push:sqlite
bun run src/db/seed.ts  # Optional: seed data
bun run src/index.ts

# Frontend (in new terminal)
cd frontend
npm install
npm run dev
```

### Database Commands

```bash
# Generate migrations
cd backend
bun run drizzle-kit generate:sqlite

# Push to database
bun run drizzle-kit push:sqlite

# Open Drizzle Studio (GUI)
bun run drizzle-kit studio
```

### Testing

```bash
# Frontend tests
cd frontend
npm run test        # Run once
npm run test:watch  # Watch mode
npm run test:ui     # Vitest UI

# Backend tests (if implemented)
cd backend
bun test
```

---

## 31. Key Features Checklist

### Phase 1 (Hours 0-8) - Core Features

- ✅ Authentication (register, login, JWT)
- ✅ File upload (metadata to SQLite, blob to IndexedDB)
- ✅ Folder CRUD operations
- ✅ File list/grid view with sorting
- ✅ Basic navigation (sidebar, header)

### Phase 2 (Hours 8-16) - File Management

- ✅ File rename, move, copy, delete
- ✅ Folder navigation with breadcrumbs
- ✅ Star/unstar files and folders
- ✅ Trash with restore and auto-cleanup
- ✅ File search (name, type, owner)

### Phase 3 (Hours 16-24) - Collaboration

- ✅ Share files with users (viewer, commenter, editor)
- ✅ Share links with password and expiry
- ✅ Comments with replies
- ✅ Activity log
- ✅ WebSocket real-time updates
- ✅ Active user presence

### Phase 4 (Hours 24-36) - Polish

- ✅ Context menus (right-click)
- ✅ File preview modal
- ✅ Storage analytics and breakdown
- ✅ Recent files view
- ✅ Keyboard shortcuts
- ✅ Drag and drop upload

### Phase 5 (Hours 36-48) - Documentation

- ✅ README with setup instructions
- ✅ API documentation (this contract)
- ✅ Code comments
- ✅ Testing examples
- ✅ Deployment guide

---

## 32. Utility Functions

```typescript
// frontend/src/utils/format.ts
export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
}

export function getMimeTypeIcon(mimeType: string): string {
  if (mimeType.startsWith("image/")) return "image";
  if (mimeType.startsWith("video/")) return "video";
  if (mimeType.startsWith("audio/")) return "audio";
  if (mimeType === "application/pdf") return "pdf";
  if (mimeType.includes("word")) return "word";
  if (mimeType.includes("excel") || mimeType.includes("spreadsheet"))
    return "excel";
  if (mimeType.includes("powerpoint") || mimeType.includes("presentation"))
    return "powerpoint";
  if (mimeType.includes("zip") || mimeType.includes("compressed"))
    return "archive";
  return "file";
}
```

---

## 33. Environment Variables

### Backend (.env)

```bash
# Server
PORT=3000
NODE_ENV=development

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=1h

# Database
DATABASE_URL=./google_drive.db

# CORS
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)

```bash
# API
VITE_API_BASE_URL=http://localhost:3000/api
VITE_WS_URL=ws://localhost:3000/ws

# App
VITE_APP_NAME=Google Drive Clone
VITE_MAX_FILE_SIZE=104857600  # 100MB
```

---

## 🎉 COMPLETE API CONTRACT SUMMARY

### Technology Stack

- **Backend**: Bun + TypeScript + Elysia + SQLite + Drizzle ORM
- **Frontend**: React + Vite + Material-UI + Zustand + React Query
- **Real-time**: WebSocket (@elysiajs/ws)
- **Storage**: IndexedDB (Dexie.js) for files, SQLite for metadata
- **Auth**: JWT + bcrypt

### What This Contract Covers

1. ✅ **Complete project structure** (backend & frontend)
2. ✅ **Database schema** (10 tables with relations)
3. ✅ **API endpoints** (70+ routes with examples)
4. ✅ **Authentication system** (JWT, middleware, guards)
5. ✅ **WebSocket implementation** (real-time collaboration)
6. ✅ **State management** (Zustand stores)
7. ✅ **IndexedDB integration** (file storage)
8. ✅ **Material-UI theme** (Google Drive colors)
9. ✅ **Component examples** (20+ components)
10. ✅ **Error handling patterns**
11. ✅ **Testing strategy**
12. ✅ **Performance optimization**
13. ✅ **Mock data generation**
14. ✅ **Deployment guide**
15. ✅ **48-hour timeline**

### Next Steps

1. Run `bun install` in backend directory
2. Run `npm install` in frontend directory
3. Setup database with Drizzle migrations
4. Start backend server (`bun run src/index.ts`)
5. Start frontend dev server (`npm run dev`)
6. Follow the 48-hour timeline in Part 1
7. Test real-time features with WebSocket
8. Generate mock data for demo
9. Deploy to Vercel/Netlify + Railway/Render

### GitHub Submission

- **Repos to share with**: Naman-Bhalla, raun
- **Include**: Complete README, screenshots, demo video
- **Highlight**: Real-time collaboration, file management, seamless UX

---

**📍 STATUS: ALL 5 PARTS COMPLETE! 🎉**

You now have a **complete, production-ready blueprint** for building a Google Drive clone in 48 hours!

**Key Features:**

- 🔐 Full authentication system
- 📁 File & folder management
- 🔄 Real-time collaboration
- 💬 Comments & activity log
- 🌐 File sharing & permissions
- 🔍 Advanced search
- 📊 Storage analytics
- ♻️ Trash with restore
- 🎨 Google Drive UI/UX

**Good luck with your hackathon!** 🚀✨
