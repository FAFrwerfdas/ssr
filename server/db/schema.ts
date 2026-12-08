import { pgTable, serial, text, integer, boolean, timestamp, pgEnum } from 'drizzle-orm/pg-core'

export const userRoleEnum = pgEnum('user_role', ['Client', 'Operator', 'Agent', 'Admin'])

export const requestStatusEnum = pgEnum('request_status', [
  'new',
  'assigned',
  'in_progress',
  'waiting',
  'escalated',
  'resolved',
  'closed',
])

export const requestPriorityEnum = pgEnum('request_priority', [
  'critical',
  'high',
  'normal',
  'low',   
])

export const customers = pgTable('customers', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  inn: text('inn'),
  contactEmail: text('contact_email'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  fullName: text('full_name').notNull(),
  role: userRoleEnum('role').notNull().default('Client'),
  isActive: boolean('is_active').notNull().default(true),
  customerId: integer('customer_id').references(() => customers.id, { onDelete: 'set null' }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const categories = pgTable('categories', {
  id: serial('id').primaryKey(),
  name: text('name').notNull().unique(),
  description: text('description'),
})

export const requests = pgTable('requests', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  status: requestStatusEnum('status').notNull().default('new'),
  priority: requestPriorityEnum('priority').notNull().default('normal'),
  customerId: integer('customer_id').notNull().references(() => customers.id),
  categoryId: integer('category_id').notNull().references(() => categories.id),
  authorId: integer('author_id').notNull().references(() => users.id),
  assigneeId: integer('assignee_id').references(() => users.id, { onDelete: 'set null' }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

export const comments = pgTable('comments', {
  id: serial('id').primaryKey(),
  requestId: integer('request_id').notNull().references(() => requests.id, { onDelete: 'cascade' }),
  authorId: integer('author_id').notNull().references(() => users.id),
  content: text('content').notNull(),
  isInternal: boolean('is_internal').notNull().default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})