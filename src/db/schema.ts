import { pgTable, text, timestamp, doublePrecision, uuid } from 'drizzle-orm/pg-core';

export const transactions = pgTable('transactions', {
  id: uuid('id').defaultRandom().primaryKey(),
  type: text('type').notNull(), // 'INCOME' or 'EXPENSE'
  amount: doublePrecision('amount').notNull(),
  category: text('category').notNull(),
  description: text('description').notNull(),
  date: timestamp('date').notNull().defaultNow(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
