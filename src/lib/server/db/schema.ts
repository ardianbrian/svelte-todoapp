import { pgTable, serial, integer, text, boolean } from 'drizzle-orm/pg-core';

export const user = pgTable('user', {
	id: serial('id').primaryKey(),
	email: text('email').notNull().unique(),
	password: text('password').notNull()
});

export const todos = pgTable('todos', {
	id: serial('id').primaryKey(),
	userId: integer('user_id').notNull(),
	title: text('title').notNull(),
	completed: boolean('completed').default(false)
});
