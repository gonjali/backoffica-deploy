import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ locals }) => {
	// The user is already authenticated by the hook
	const user = locals.user;

	return json({
		success: true,
		data: {
			message: `Welcome ${user?.username}!`,
			role: user?.role,
			dashboard: {
				totalUsers: 1250,
				activeServices: 45,
				revenue: 125000
			}
		}
	});
}; 