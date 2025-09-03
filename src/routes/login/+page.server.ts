import { db } from '$lib/server/db';
import { user } from '$lib/server/db/schema';
import { fail, redirect, type Actions } from '@sveltejs/kit';
import { compare } from 'bcryptjs';
import { eq } from 'drizzle-orm';

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const data = await request.formData();
		const email = data.get('email') as string;
		const password = data.get('password') as string;

		const [users] = await db.select().from(user).where(eq(user.email, email));
		if (!users) return fail(400, { error: 'Invalid credentials' });

		const valid = await compare(password, users.password);
		if (!valid) return fail(400, { error: 'Invalid passwords' });

		cookies.set('session', String(users.id), {
			path: '/',
			httpOnly: true,
			sameSite: 'strict',
			secure: process.env.NODE_ENV === 'production',
			maxAge: 60 * 60 * 24 * 7 // 1 minggu
		});

		throw redirect(303, '/dashboard');
	}
};
