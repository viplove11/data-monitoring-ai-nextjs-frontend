'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const handleSignOut = async () => {
    await signOut({ callbackUrl: '/auth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Profile
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Manage your account information
              </p>
            </div>
            <button
              onClick={handleSignOut}
              className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition duration-200"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* User Information */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Account Details
          </h2>

          <div className="space-y-6">
            {/* Username */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                Username
              </label>
              <p className="text-lg text-gray-900 dark:text-white">
                {session?.user?.username}
              </p>
            </div>

            {/* Email */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                Email Address
              </label>
              <p className="text-lg text-gray-900 dark:text-white">
                {session?.user?.email}
              </p>
            </div>

            {/* Mobile */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                Mobile Number
              </label>
              <p className="text-lg text-gray-900 dark:text-white">
                {session?.user?.mobile}
              </p>
            </div>

            {/* Role */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                Role
              </label>
              <p className="text-lg text-gray-900 dark:text-white capitalize">
                {session?.user?.role}
              </p>
            </div>

            {/* Account Status */}
            <div className="pb-4">
              <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                Account Status
              </label>
              <div className="flex items-center">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    session?.user?.isVerified
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {session?.user?.isVerified ? 'Verified' : 'Not Verified'}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex gap-4">
            <button
              onClick={() => router.push('/home/server-selection')}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition duration-200"
            >
              Go to Dashboard
            </button>
            <button
              onClick={() => router.back()}
              className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition duration-200"
            >
              Go Back
            </button>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl shadow-lg p-6 mt-6">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
            Session Information
          </h3>
          <p className="text-sm text-blue-700 dark:text-blue-300">
            Your session is active and secure. All your data is protected with
            industry-standard encryption.
          </p>
        </div>
      </div>
    </div>
  );
}
