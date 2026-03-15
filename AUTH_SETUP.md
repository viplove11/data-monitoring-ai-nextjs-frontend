# Authentication Setup Documentation

## Overview
This application uses **NextAuth.js v4** for authentication with JWT strategy and MongoDB for user data storage. The authentication system includes user registration with email and mobile fields, session management, and protected routes.

## Features Implemented

✅ **User Registration** with username, email, mobile, and password  
✅ **Login/Logout** functionality using NextAuth credentials provider  
✅ **Session Management** with JWT tokens  
✅ **Protected Routes** using middleware  
✅ **User Profile** page displaying all user information  
✅ **Secure Password** hashing using bcryptjs  
✅ **MongoDB Integration** with Mongoose ODM  
✅ **Responsive UI** with Tailwind CSS  

## Setup Instructions

### 1. Environment Variables
Create a `.env.local` file in the root directory (use `.env.local.example` as reference):

```bash
cp .env.local.example .env.local
```

Then update the following variables:

```env
# MongoDB Connection String
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database

# NextAuth Secret (generate using: openssl rand -base64 32)
NEXTAUTH_SECRET=your_generated_secret_here

# Application URL
NEXTAUTH_URL=http://localhost:3000

# Node Environment
NODE_ENV=development
```

### 2. Generate NextAuth Secret
Run this command to generate a secure secret:

```bash
openssl rand -base64 32
```

Or visit: https://generate-secret.vercel.app/32

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```

Visit http://localhost:3000 - you'll be redirected to the auth page.

## User Model Schema

The User model includes the following fields:

| Field | Type | Required | Unique | Description |
|-------|------|----------|--------|-------------|
| username | String | Yes | Yes | 3-30 characters |
| email | String | Yes | Yes | Valid email format |
| mobile | String | Yes | Yes | Valid phone number |
| password | String | Yes | No | Min 6 characters (hashed) |
| role | String | No | No | Default: 'user' |
| isVerified | Boolean | No | No | Default: false |
| image | String | No | No | Profile image URL |

## API Routes

### 1. Registration
**POST** `/api/register`

Request body:
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "mobile": "+1234567890",
  "password": "password123"
}
```

Success response (201):
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "...",
    "username": "johndoe",
    "email": "john@example.com",
    "mobile": "+1234567890",
    "role": "user"
  }
}
```

### 2. NextAuth API
**GET/POST** `/api/auth/[...nextauth]`

Handles all NextAuth operations including:
- Sign in
- Sign out
- Session management
- CSRF token generation

## Protected Routes

The following routes require authentication (configured in `src/middleware.js`):

- `/home/*` - All home pages
- `/profile/*` - User profile pages
- `/settings/*` - Settings pages
- `/configure-automation-setting/*` - Configuration pages

Unauthenticated users will be redirected to `/auth`.

## Session Data Structure

The session includes the following user data:

```javascript
{
  user: {
    id: "user_id",
    username: "johndoe",
    email: "john@example.com",
    mobile: "+1234567890",
    role: "user",
    image: null,
    isVerified: false
  }
}
```

## Using Session in Components

### Client Components
```javascript
'use client';
import { useSession, signOut } from 'next-auth/react';

export default function MyComponent() {
  const { data: session, status } = useSession();
  
  if (status === 'loading') return <div>Loading...</div>;
  if (!session) return <div>Not authenticated</div>;
  
  return (
    <div>
      <p>Welcome, {session.user.username}!</p>
      <p>Email: {session.user.email}</p>
      <p>Mobile: {session.user.mobile}</p>
      <button onClick={() => signOut()}>Sign Out</button>
    </div>
  );
}
```

### Server Components
```javascript
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export default async function MyPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/auth');
  }
  
  return (
    <div>
      <p>Welcome, {session.user.username}!</p>
    </div>
  );
}
```

## Navigation Flow

1. User visits `/` → Redirected to `/auth` (if not logged in) or `/home/server-selection` (if logged in)
2. User registers at `/auth` → Account created → Redirected to login
3. User logs in → Session created → Redirected to `/home/server-selection`
4. User can access protected routes
5. User can view profile at `/profile`
6. User signs out → Session destroyed → Redirected to `/auth`

## File Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/route.js  # NextAuth handler
│   │   └── register/route.js            # Registration endpoint
│   ├── auth/page.js                     # Login/Register page
│   ├── profile/page.js                  # User profile page
│   ├── layout.js                        # Root layout with SessionProvider
│   └── page.js                          # Home page (redirects)
├── components/
│   └── SessionProvider.js               # Client-side session wrapper
├── lib/
│   ├── auth.js                          # NextAuth configuration
│   └── mongodb.js                       # MongoDB connection
├── models/
│   └── User.js                          # User Mongoose model
└── middleware.js                        # Route protection
```

## Testing the Setup

1. **Register a new user**
   - Navigate to http://localhost:3000
   - Click "Sign Up"
   - Fill in username, email, mobile, and password
   - Submit the form

2. **Login**
   - Use the username and password from registration
   - You'll be redirected to `/home/server-selection`

3. **View Profile**
   - Navigate to http://localhost:3000/profile
   - View your user information (username, email, mobile, role)

4. **Test Protected Routes**
   - Try accessing `/home/server-selection` without logging in
   - You should be redirected to `/auth`

5. **Logout**
   - Click "Sign Out" on the profile page
   - You'll be redirected to `/auth`

## Security Features

- ✅ Password hashing with bcryptjs (salt rounds: 10)
- ✅ JWT-based sessions with configurable expiry (30 days)
- ✅ CSRF protection (built into NextAuth)
- ✅ Secure session cookies (httpOnly, secure in production)
- ✅ Input validation on both client and server
- ✅ MongoDB unique constraints on username, email, and mobile
- ✅ Password minimum length requirement (6 characters)

## Troubleshooting

### "Please define the MONGODB_URI environment variable"
- Ensure `.env.local` exists and contains valid `MONGODB_URI`
- Restart your development server after creating/modifying `.env.local`

### "Invalid username or password"
- Check if the user exists in the database
- Verify the password is correct
- Check MongoDB connection

### Session not persisting
- Verify `NEXTAUTH_SECRET` is set in `.env.local`
- Clear browser cookies and try again
- Check if `NEXTAUTH_URL` matches your application URL

### Protected routes not working
- Ensure middleware is configured correctly
- Check if session is valid
- Verify the route is included in middleware matcher

## Future Enhancements

- Email verification system
- Password reset functionality
- Two-factor authentication (2FA)
- OAuth providers (Google, GitHub, etc.)
- User settings/preferences update
- Profile image upload
- Role-based access control (RBAC)
- Activity logging and audit trail

## Support

For issues or questions, please check:
- NextAuth.js documentation: https://next-auth.js.org
- MongoDB documentation: https://docs.mongodb.com
- Next.js documentation: https://nextjs.org/docs
