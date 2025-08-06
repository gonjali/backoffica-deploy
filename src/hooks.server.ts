import { verifyToken, extractTokenFromHeader } from '$lib/auth';
import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	// Check if the request is for admin API routes
	if (event.url.pathname.startsWith('/api/admin/')) {
		const authHeader = event.request.headers.get('authorization');
		const token = extractTokenFromHeader(authHeader);

		if (!token) {
			return new Response(JSON.stringify({ 
				success: false, 
				message: 'No token provided' 
			}), {
				status: 401,
				headers: { 'Content-Type': 'application/json' }
			});
		}

		const payload = verifyToken(token);
		if (!payload) {
			return new Response(JSON.stringify({ 
				success: false, 
				message: 'Invalid token' 
			}), {
				status: 401,
				headers: { 'Content-Type': 'application/json' }
			});
		}

		// Add user info to event.locals for use in API routes
		event.locals.user = payload;
	}

	return resolve(event);
}; 