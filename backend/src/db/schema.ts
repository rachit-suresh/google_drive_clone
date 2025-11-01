import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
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
  storageUsed: integer("storage_used").default(0).notNull(),
  storageQuota: integer("storage_quota").default(15000000000).notNull(),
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
  parentFolderId: integer("parent_folder_id"),
  ownerId: integer("owner_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  color: text("color").default("#1a73e8"),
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
// FILES TABLE
// ============================================
export const files = sqliteTable("files", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  originalName: text("original_name").notNull(),
  mimeType: text("mime_type").notNull(),
  size: integer("size").notNull(),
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
  indexeddbKey: text("indexeddb_key").notNull(),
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
  metadata: text("metadata"),
  createdAt: text("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

// ============================================
// RELATIONS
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
