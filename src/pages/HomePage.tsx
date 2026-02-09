import { Link } from "react-router";
import { useAuthStore } from "../store/auth.store";

export default function HomePage() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  return (
    <div>
      <div className="min-h-[calc(100vh-4rem)] bg-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
              <span className="block">Healthcare System</span>
              <span className="block text-blue-600 mt-2">
                ระบบจัดการข้อมูลสุขภาพ
              </span>
            </h1>
            <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              ระบบบันทึกและจัดการข้อมูลสุขภาพส่วนบุคคล
              ติดตามสุขภาพของคุณได้อย่างง่ายดาย
            </p>
            <div className="mt-10">
              {isAuthenticated ? (
                <div>
                  <div className="mb-4">
                    <p>
                      ยินดีต้อนรับ{" "}
                      <span className="font-bold text-blue-600">
                        {user?.username}
                      </span>
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10"
                      to="/health-records"
                    >
                      {" "}
                      ไปที่บันทึกสุขภาพ →
                    </Link>
                  </div>
                </div>
              ) : (
                <div></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
