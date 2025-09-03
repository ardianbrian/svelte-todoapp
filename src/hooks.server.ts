// src/hooks.server.ts
import { db } from '$lib/server/db';
import type { Handle } from '@sveltejs/kit';
import { parse } from 'cookie';

export const handle: Handle = async ({ event, resolve }) => {
	const cookies = parse(event.request.headers.get('cookie') || '');
	const session = cookies.session;

	if (session) {
		const foundUser = await db.query.user.findFirst({
			where: (u, { eq }) => eq(u.id, Number(session))
		});
		event.locals.user = foundUser ?? null;
	} else {
		event.locals.user = null;
	}

	return resolve(event);
};
