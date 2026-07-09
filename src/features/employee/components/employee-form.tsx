"use client";

import { Controller } from "react-hook-form";
import { useEmployeeForm } from "@/features/employee/hooks";

export default function EmployeeForm() {
  const { form, onSubmit, isPending, result } = useEmployeeForm();

  return (
    <form onSubmit={onSubmit} className="flex-1 space-y-6 p-6 bg-white rounded-4xl shadow-sm">
      {/* Fullname (Text Input) */}
      <Controller
        name="fullName"
        control={form.control}
        render={({ field, fieldState }) => (
          <div className="space-y-1.5">
            <label htmlFor="fullName" className="block text-sm font-medium">
              Fullname
            </label>
            <input
              {...field}
              id="fullName"
              type="text"
              disabled={isPending}
              className="w-full rounded-full bg-neutral-100 py-3 px-4"
              placeholder="Enter fullname here..."
            />
            {fieldState.error && <p className="text-red-500 text-xs">{fieldState.error.message}</p>}
          </div>
        )}
      />

      {/* Email (Email Input) */}
      <Controller
        name="email"
        control={form.control}
        render={({ field, fieldState }) => (
          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-sm font-medium">
              Email Address
            </label>
            <input
              {...field}
              id="email"
              type="email"
              disabled={isPending}
              className="w-full rounded-full bg-neutral-100 py-3 px-4"
              placeholder="Enter email address here..."
            />
            {fieldState.error && <p className="text-red-500 text-xs">{fieldState.error.message}</p>}
          </div>
        )}
      />

      {/* Salary (Number Input) */}
      <Controller
        name="salary"
        control={form.control}
        render={({ field, fieldState }) => (
          <div className="space-y-1.5">
            <label htmlFor="salary" className="block text-sm font-medium">
              Salary
            </label>
            <input
              {...field}
              id="salary"
              type="number"
              disabled={isPending}
              className="w-full rounded-full bg-neutral-100 py-3 px-4"
              placeholder="Enter salary here..."
              value={field.value ?? ""}
              onChange={(e) => field.onChange(e.target.value !== "" ? e.target.valueAsNumber : undefined)}
            />
            {fieldState.error && <p className="text-red-500 text-xs">{fieldState.error.message}</p>}
          </div>
        )}
      />

      {/* Date Of Birth (Date Input) */}
      <Controller
        name="dateOfBirth"
        control={form.control}
        render={({ field, fieldState }) => (
          <div className="space-y-1.5">
            <label htmlFor="dateOfBirth" className="block text-sm font-medium">
              Date Of Birth
            </label>
            <input
              {...field}
              id="dateOfBirth"
              type="date"
              disabled={isPending}
              className="w-full rounded-full bg-neutral-100 py-3 px-4"
              value={field.value instanceof Date ? field.value.toISOString().split("T")[0] : ""}
              onChange={(e) => field.onChange(e.target.value !== "" ? e.target.valueAsDate : undefined)}
            />
            {fieldState.error && <p className="text-red-500 text-xs">{fieldState.error.message}</p>}
          </div>
        )}
      />

      {/* Gender (Radio Button) */}
      <Controller
        name="gender"
        control={form.control}
        render={({ field: { onChange, value, name }, fieldState }) => (
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Gender</label>
            <div className="flex gap-4 mt-1">
              {["Male", "Female"].map((option) => (
                <label key={option} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name={name}
                    value={option}
                    checked={value === option}
                    disabled={isPending}
                    onChange={() => onChange(option)}
                    className="accent-blue-600"
                  />
                  <span className="text-sm">{option}</span>
                </label>
              ))}
            </div>
            {fieldState.error && <p className="text-red-500 text-xs">{fieldState.error.message}</p>}
          </div>
        )}
      />

      {/* Employment Type (Select) */}
      <Controller
        name="employmentType"
        control={form.control}
        render={({ field, fieldState }) => (
          <div className="space-y-1.5">
            <label htmlFor="employmentType" className="block text-sm font-medium">
              Employment Status
            </label>
            <select
              {...field}
              id="employmentType"
              disabled={isPending}
              value={field.value ?? "FullTime"}
              className="w-full rounded-full bg-neutral-100 py-3 px-4 outline-none cursor-pointer disabled:cursor-not-allowed"
            >
              <option value="FullTime">Full Time</option>
              <option value="PartTime">Part Time</option>
              <option value="Contract">Contract</option>
            </select>
            {fieldState.error && <p className="text-red-500 text-xs">{fieldState.error.message}</p>}
          </div>
        )}
      />

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isPending || !form.formState.isValid}
        className="w-full bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 disabled:bg-neutral-300 font-medium"
      >
        {isPending ? "Creating..." : "Add Employee"}
      </button>

      {/* General Error Message */}
      {result && !result.success && !result.errors && (
        <div className="bg-red-50 text-red-600 py-3 px-4 text-sm rounded-xl border border-red-200">{result.message}</div>
      )}
    </form>
  );
}
