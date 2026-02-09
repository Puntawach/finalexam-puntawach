import {
  Link,
  useLoaderData,
  useRevalidator,
  useSearchParams,
} from "react-router";
import { axiosInstance } from "../../config/axios.config";
import { toast } from "sonner";
import { AxiosError } from "axios";
import type { HealthRecord } from "../../types/health.type";

export default function HealthRecord() {
  const [searchParams, setSearchParams] = useSearchParams();
  const record = useLoaderData<HealthRecord>();
  console.log("record", record);

  const revalidate = useRevalidator();

  const onDelete = async (id: string) => {
    try {
      await axiosInstance.delete(`/health-records/${id}`);
      toast.success("ลบข้อมูลสำเร็จ!");
      revalidate.revalidate();
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data.message);
      }
      toast.error("ลบไม่สำเร็จ");
    }
  };
  return (
    <div className="">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">HealthRecord</h1>
          <Link
            to="/health-records/create"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition"
          >
            + สร้างบันทึกใหม่
          </Link>
        </div>
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Unit
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Note
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {record.healthRecords.map((list) => (
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {list.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {list.value}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {list.unit}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {list.note}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                    <Link
                      to={`/health-records/${list.id}/edit`}
                      className="text-yellow-600 hover:text-yellow-900"
                    >
                      แก้ไข
                    </Link>
                    <button
                      onClick={() => {
                        onDelete(list.id);
                      }}
                      className="text-red-600 hover:text-red-900"
                    >
                      ลบ
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <div className="flex justify-end gap-4">
            <button> back</button>

            {Array.from(
              {
                length:
                  200 /
                  (isNaN(record.pagination.limit)
                    ? 10
                    : record.pagination.limit || 10),
              },
              (_, index) => index + 1,
            ).map((number) => (
              <button
                className="bg-blue-500 m-2 p-2"
                onClick={() =>
                  setSearchParams({
                    page: String(number),
                    limit: record.pagination.limit,
                  })
                }
              >
                {number}
              </button>
            ))}

            {/* <button
              onClick={() =>
                setSearchParams({
                  page: "1",
                })
              }
            >
              1
            </button>
            <button
              onClick={() =>
                setSearchParams({
                  page: "2",
                })
              }
            >
              2
            </button>
            <button
              onClick={() =>
                setSearchParams({
                  page: "3",
                })
              }
            >
              3
            </button> */}
            <button> next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
