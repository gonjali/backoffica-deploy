import jwt from 'jsonwebtoken';

const JWT_SECRET = 'your-secret-key-change-in-production';

export interface JWTPayload {
	username: string;
	role: string;
	iat: number;
	exp: number;
}

export function verifyToken(token: string): JWTPayload | null {
	try {
		const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload;
		return decoded;
	} catch (error) {
		return null;
	}
}

export function extractTokenFromHeader(authHeader: string | null): string | null {
	if (!authHeader || !authHeader.startsWith('Bearer ')) {
		return null;
	}
	return authHeader.substring(7);
} 