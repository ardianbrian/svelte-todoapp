import { fail, redirect, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from '../register/$types';
import { db } from '$lib/server/db';
import { todos } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';

export const load: PageServerLoad = async ({ cookies }) => {
	const session = cookies.get('session');
	if (!session) throw redirect(303, '/login');

	const userTodos = await db
		.select()
		.from(todos)
		.where(eq(todos.userId, Number(session)));
	return { todos: userTodos };
};

export const actions: Actions = {
	add: async ({ request, cookies }) => {
		const session = cookies.get('session');
		if (!session) throw redirect(303, '/login');

		const data = await request.formData();
		const title = data.get('title') as string;
		if (!title || !title.trim()) return fail(400, { error: 'Text Required' });

		await db.insert(todos).values({ userId: Number(session), title, completed: false });
		return { success: true };
	},
	toggle: async ({ request, cookies }) => {
		const session = cookies.get('session');
		if (!session) throw redirect(303, '/login');

		const data = await request.formData();
		const id = Number(data.get('id'));
		const completed = data.get('completed') === 'true';

		await db.update(todos).set({ completed }).where(eq(todos.id, id));
		return { success: true };
	},
	delete: async ({ request, cookies }) => {
		const session = cookies.get('session');
		if (!session) throw redirect(303, '/login');

		const data = await request.formData();
		const id = Number(data.get('id'));

		await db.delete(todos).where(eq(todos.id, id));
		return { success: true };
	}
};
