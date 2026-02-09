import { zodResolver } from "@hookform/resolvers/zod";
import FieldInput from "../../components/FieldInput";
import { loginSchema, type LoginSchema } from "../../schemas/auth.schema";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { axiosInstance } from "../../config/axios.config";
import { toast } from "sonner";
import { useAuthStore } from "../../store/auth.store";
import { AxiosError } from "axios";

export default function LoginPage() {
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();
  const {
    setError,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginSchema) => {
    try {
      const res = await axiosInstance.post("/auth/login", data);
      const user = res.data.data.user;
      const token = res.data.data.token;
      setAuth(user, token);
      toast.success(res.data.message);
      navigate("/health-records");
      console.log(token);
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data.message);
        setError("username", error.response?.data.message);
      }
      toast.error("login error");
    }
  };
  return (
    <main>
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="text-center text-3xl font-extrabold text-gray-900">
              เข้าสู่ระบบ
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600 mx-2">
              หรือ
              <Link
                className="font-medium text-blue-600 hover:text-blue-500"
                to="/auth/register"
              >
                สมัครสมาชิก
              </Link>
            </p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
            <FieldInput
              placeholder="กรอก username"
              type="text"
              label="username"
              {...register("username")}
              error={errors.username?.message}
            />
            <FieldInput
              placeholder="กรอก password"
              type="text"
              label="password"
              {...register("password")}
              error={errors.password?.message}
            />

            <button className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed">
              {isSubmitting ? "กำลังล็อคอิน" : "ล็อคอิน"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
