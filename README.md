# Backoffice Deployaja

A modern admin dashboard with JWT authentication built with SvelteKit.

## Features

- 🔐 JWT-based authentication
- 🛡️ Protected admin routes
- 📊 Dashboard with statistics
- 🎨 Modern dark theme UI
- 📱 Responsive design

## Login Credentials

The system uses hardcoded credentials for demonstration:

- **Username:** `admin`
- **Password:** `password123`

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

4. Login with the credentials above

5. After successful login, you'll be redirected to `/admin` dashboard

## API Endpoints

### Authentication
- `POST /api/login` - Login endpoint
  - Body: `{ "username": "admin", "password": "password123" }`
  - Returns: `{ "success": true, "token": "jwt_token" }`

### Protected Admin Routes
- `GET /api/admin/dashboard` - Get dashboard data
  - Requires: `Authorization: Bearer <jwt_token>`
  - Returns: Dashboard statistics

## Security Features

- JWT tokens with 24-hour expiration
- Server-side route protection for `/api/admin/*` endpoints
- Client-side authentication checks
- Automatic token validation in hooks

## Project Structure

```
src/
├── routes/
│   ├── +page.svelte          # Login page
│   ├── admin/
│   │   ├── +layout.svelte    # Admin layout with auth check
│   │   └── +page.svelte      # Admin dashboard
│   └── api/
│       ├── login/
│       │   └── +server.ts    # Login API endpoint
│       └── admin/
│           └── dashboard/
│               └── +server.ts # Protected dashboard API
├── lib/
│   └── auth.ts               # JWT utilities
├── hooks.server.ts           # Server-side authentication hook
└── app.d.ts                  # TypeScript definitions
```

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run check` - Type check

## Security Notes

⚠️ **Important:** This is a demonstration project with hardcoded credentials. For production use:

1. Change the JWT secret in `/src/routes/api/login/+server.ts`
2. Implement proper user authentication with database
3. Use environment variables for sensitive data
4. Add rate limiting and additional security measures
