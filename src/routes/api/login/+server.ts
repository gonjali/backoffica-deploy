import { json } from '@sveltejs/kit';
import jwt from 'jsonwebtoken';

const JWT_SECRET = 'your-secret-key-change-in-production';
const HARDCODED_USER = 'admin';
const HARDCODED_PASSWORD = 'password123';

export async function POST({ request }) {
	try {
		const { username, password } = await request.json();

		// Validate hardcoded credentials
		if (username === HARDCODED_USER && password === HARDCODED_PASSWORD) {
			// Generate JWT token
			const token = jwt.sign(
				{ 
					username: username,
					role: 'admin',
					iat: Math.floor(Date.now() / 1000),
					exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 hours
				},
				JWT_SECRET
			);

			return json({
				success: true,
				token: token,
				message: 'Login successful'
			});
		} else {
			return json({
				success: false,
				message: 'Invalid credentials'
			}, { status: 401 });
		}
	} catch (error) {
		return json({
			success: false,
			message: 'Internal server error'
		}, { status: 500 });
	}
} 