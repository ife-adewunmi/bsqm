import { pgTable, serial, varchar, text, timestamp, jsonb } from 'drizzle-orm/pg-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';

export const waitlist = pgTable('waitlist', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  phone: varchar('phone', { length: 50 }),
  userType: varchar('user_type', { length: 50 }).notNull(),
  interests: jsonb('interests').$type<string[]>().default([]),
  message: text('message'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull()
});

// Generate Zod schemas from Drizzle schema
// export const insertWaitlistSchema = createInsertSchema(waitlist, {
//   name: (schema) => schema.name.min(1, 'Name is required').max(255),
//   email: (schema) => schema.email.email('Invalid email format'),
//   phone: (schema) => schema.phone.optional(),
//   userType: (schema) => schema.userType.min(1, 'User type is required'),
//   interests: (schema) => schema.interests.optional(),
//   message: (schema) => schema.message.optional()
// });

// export const selectWaitlistSchema = createSelectSchema(waitlist);

// export type InsertWaitlist = typeof waitlist.$inferInsert;
// export type SelectWaitlist = typeof waitlist.$inferSelect;

// Generate basic Zod schemas from Drizzle schema
export const insertWaitlistSchema = createInsertSchema(waitlist);
export const selectWaitlistSchema = createSelectSchema(waitlist);

export type InsertWaitlist = typeof waitlist.$inferInsert;
export type SelectWaitlist = typeof waitlist.$inferSelect;
