import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useLoaderData, useNavigate } from "react-router";
import FieldInput from "../../components/FieldInput";
import {
  healthCreateSchema,
  type HealthCreateSchema,
} from "../../schemas/health.schema";
import type { HealthRecord } from "../../types/health.type";
import { axiosInstance } from "../../config/axios.config";
import { toast } from "sonner";
import { AxiosError } from "axios";

export default function UpdateHealthRecord() {
  const loadData = useLoaderData<HealthRecord>();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(healthCreateSchema),
    defaultValues: {
      type: loadData.type || "",
      note: loadData.note || "",
      unit: loadData.unit || "",
      value: loadData.value || "",
    },
  });

  const onSubmit = async (data: HealthCreateSchema) => {
    try {
      await axiosInstance.patch(`health-records/${loadData.id}`, data);
      toast.success("Updaate success");
      navigate("/health-records");
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data.message);
      }
      toast.error("create error");
    }
  };

  return (
    <div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6"></div>
        <div className="bg-white shadow sm:rounded-lg">
          <div>
            <p>สร้างบันทึสุขภาพใหม่</p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
            <FieldInput
              label="type"
              {...register("type")}
              error={errors.type?.message}
            />
            <FieldInput label="value" {...register("value")} />
            <FieldInput label="unit" {...register("unit")} />
            <FieldInput label="note" {...register("value")} />
            <div className="flex justify-end gap-4">
              <Link to="/health-records">ยกเลิก</Link>
              <button>{isSubmitting ? "กำลังบันทึก" : "บันทึก"}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
