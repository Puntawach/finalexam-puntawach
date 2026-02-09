import { Link, useNavigate } from "react-router";
import FieldInput from "../../components/FieldInput";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterSchema } from "../../schemas/auth.schema";
import { axiosInstance } from "../../config/axios.config";
import { toast } from "sonner";
import { AxiosError } from "axios";

export default function RegisterPage() {
  const navigate = useNavigate();
  const {
    setError,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      password: "",
      role: undefined,
    },
  });

  const onSubmit = async (data: RegisterSchema) => {
    try {
      await axiosInstance.post("/auth/register", data);
      console.log("data", data);
      toast.success("register success");
      navigate("/auth/login");
    } catch (error) {
      if (error instanceof AxiosError) {
        const message = error.response?.data.message;
        toast.error(message);
        setError("username", message);
      }
      toast.error("register error");
      console.log("error", error);
    }
  };

  return (
    <main>
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="text-center text-3xl font-extrabold text-gray-900">
              สมัครสมาชิก
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              หรือ
              <Link
                className="font-medium text-blue-600 hover:text-blue-500"
                to="/auth/login"
              >
                เข้าสู่ระบบ
              </Link>
            </p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
            <FieldInput
              type="text"
              label="username"
              placeholder="กรอก username"
              {...register("username")}
              error={errors.username?.message}
            />
            <FieldInput
              type="password"
              label="password"
              placeholder="กรอก password"
              {...register("password")}
              error={errors.password?.message}
            />
            <div>
              <label
                className="block text-sm font-medium text-gray-700"
                htmlFor="role"
              >
                role
              </label>
              <select
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                {...register("role")}
                {...(errors.role && (
                  <p className="text-500">{errors.role.message}</p>
                ))}
              >
                <option value="">เลือก role</option>
                <option value="PATIENT">PATIENT</option>
                <option value="DOCTOR">DOCTOR</option>
              </select>
            </div>

            <button className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed">
              {isSubmitting ? "กำลังสมัคร" : "สมัครสมาชิก"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
