import { type InputHTMLAttributes } from "react";

type FieldSelectProps = {
  label: string;
  error?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export default function FieldSelect({
  label,
  ...inputProps
}: FieldSelectProps) {
  return (
    <div className="flex flex-col gap-1">
      <label
        className="block text-sm font-medium text-gray-700"
        htmlFor={inputProps.name}
      >
        {label}
      </label>
      <input
        id={inputProps.name}
        className="bormt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-smder"
        {...inputProps}
      />
    </div>
  );
}
