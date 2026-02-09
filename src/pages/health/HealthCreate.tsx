import { useForm } from "react-hook-form";
import FieldInput from "../../components/FieldInput";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  healthCreateSchema,
  type HealthCreateSchema,
} from "../../schemas/health.schema";
import { axiosInstance } from "../../config/axios.config";
import { toast } from "sonner";
import { AxiosError } from "axios";
import { Link, useNavigate } from "react-router";

export default function HealthCreate() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(healthCreateSchema),
    defaultValues: {
      type: "",
      note: "",
      unit: "",
      value: "",
    },
  });

  const onSubmit = async (data: HealthCreateSchema) => {
    try {
      await axiosInstance.post("/health-records", data);
      toast.success("สร้างบันทึกสำเร็จ!");
      navigate("/health-records");
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data.message);
      }
      toast.error("สร้างบันทึกไม่สำเร็จ");
    }
  };

  return (
    <div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6"></div>
        <p className="text-3xl font-bold text-gray-900">สร้างบันทึสุขภาพใหม่</p>
        <div className="bg-white shadow sm:rounded-lg">
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
            <FieldInput
              label="type"
              {...register("type")}
              error={errors.type?.message}
            />
            <FieldInput
              label="value"
              {...register("value")}
              error={errors.value?.message}
            />
            <FieldInput
              label="unit"
              {...register("unit")}
              error={errors.unit?.message}
            />
            <FieldInput
              label="note"
              {...register("value")}
              error={errors.note?.message}
            />
            <div className="flex justify-end gap-4">
              <Link
                to="/health-records"
                className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                ยกเลิก
              </Link>
              <button className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                {isSubmitting ? "กำลังบันทึก" : "บันทึก"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
