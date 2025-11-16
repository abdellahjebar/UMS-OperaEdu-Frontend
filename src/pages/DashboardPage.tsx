import { useAuthStore } from '../store/auth.store';
import { LogOut, User } from 'lucide-react';

export default function DashboardPage() {
  const { user, logout, hasRole } = useAuthStore();

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">UMS Dashboard</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-gray-600" />
              <span className="text-sm text-gray-700">{user?.fullName}</span>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                {user?.userType}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Welcome, {user?.fullName}!
          </h2>
          <p className="text-gray-600">
            Role: {user?.roles.join(', ')}
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Access</h3>
            <p className="text-gray-600">Dashboard features coming soon...</p>
          </div>

          {hasRole('Student') && (
            <div className="bg-blue-50 rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">My Enrollments</h3>
              <p className="text-blue-700">View your enrolled courses</p>
            </div>
          )}

          {hasRole('Admin') && (
            <div className="bg-purple-50 rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-purple-900 mb-2">Admin Panel</h3>
              <p className="text-purple-700">Manage students, courses, and more</p>
            </div>
          )}

          {hasRole('Faculty') && (
            <div className="bg-green-50 rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-green-900 mb-2">My Sections</h3>
              <p className="text-green-700">View your teaching schedule</p>
            </div>
          )}
        </div>

        {/* Backend Status */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-green-800 font-medium">✅ Backend Connected</p>
          <p className="text-green-700 text-sm mt-1">
            API: http://localhost:5263/api | Tenant: testuniversity
          </p>
        </div>
      </main>
    </div>
  );
}
