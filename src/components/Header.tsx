import { Link } from "react-router";
import { useAuthStore } from "../store/auth.store";

export default function Header() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const user = useAuthStore((state) => state.user);
  console.log("user", user);

  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div>
            <Link
              to="/"
              className="text-xl font-bold text-blue-600 hover:text-blue-700"
            >
              Healthcare System
            </Link>
            {isAuthenticated ? (
              <Link
                to="/health-records"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                Health Record
              </Link>
            ) : (
              ""
            )}
          </div>
          {isAuthenticated ? (
            <div className="flex gap-4 items-center ">
              <p>
                สวัสดี <span>{user?.username}</span>
              </p>
              <p className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                <span>{user?.role}</span>
              </p>
              <button
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition"
                onClick={clearAuth}
              >
                {" "}
                Log out
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <Link to="/auth/login" className="">
                เข้าสู่ระบบ
              </Link>
              <Link
                to="auth/register"
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md"
              >
                สมัครสมาชิก
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
