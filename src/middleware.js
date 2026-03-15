export { default } from 'next-auth/middleware';

// Protect these routes - require authentication
export const config = {
  matcher: [
    '/home/:path*',
    '/profile/:path*',
    '/settings/:path*',
    '/configure-automation-setting/:path*',
  ],
};
