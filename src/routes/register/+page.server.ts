import { db } from '$lib/server/db';
import { user } from '$lib/server/db/schema';
import { fail, redirect, type Actions } from '@sveltejs/kit';
import bcrypt from 'bcryptjs';

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const email = data.get('email') as string;
		const password = data.get('password') as string;

		if (!email || !password) {
			return fail(400, { error: 'Email and password required' });
		}

		const hashed = await bcrypt.hash(password, 10);

		try {
			await db.insert(user).values({ email, password: hashed });
		} catch {
			return fail(400, { error: 'User already exists' });
		}

		throw redirect(303, '/login');
	}
};
