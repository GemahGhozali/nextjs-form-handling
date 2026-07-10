"use client";

import { Controller } from "react-hook-form";
import { EmployeeListItem } from "../types";
import { useEmployeeForm } from "@/features/employee/hooks";

interface EmployeeFormProps {
  employeeToEdit?: EmployeeListItem;
  resetEmployeeState: () => void;
}

export default function EmployeeForm({ employeeToEdit, resetEmployeeState }: EmployeeFormProps) {
  const { form, isPending, result, onSubmit, resetForm } = useEmployeeForm({ employeeToEdit, resetEmployeeState });

  return (
    <form onSubmit={onSubmit} className="flex-1 space-y-6 p-6 bg-white rounded-4xl shadow-sm">
      {/* Fullname (Text Input) */}
      <Controller
        name="fullName"
        control={form.control}
        render={({ field, fieldState }) => (
          <div className="space-y-1.5">
            <label htmlFor="fullName" className="block font-bold">
              Fullname <span className="text-red-600">*</span>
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
            <label htmlFor="email" className="block font-bold">
              Email Address <span className="text-red-600">*</span>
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
            <label htmlFor="salary" className="block font-bold">
              Salary <span className="text-red-600">*</span>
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
            <label htmlFor="dateOfBirth" className="block font-bold">
              Date Of Birth <span className="text-red-600">*</span>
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
            <label className="block font-bold">
              Gender <span className="text-red-600">*</span>
            </label>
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
            <label htmlFor="employmentType" className="block font-bold">
              Employment Status <span className="text-red-600">*</span>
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

      {/* Avatar (File Input) */}
      <Controller
        name="avatar"
        control={form.control}
        render={({ field: { value, onChange, ref, ...fieldProps }, fieldState }) => (
          <div className="space-y-1.5">
            <input
              {...fieldProps}
              id="avatar"
              type="file"
              accept="image/jpeg, image/jpg, image/png, image/webp"
              disabled={isPending}
              ref={ref}
              value=""
              onChange={(e) => {
                const file = e.target.files?.[0];
                onChange(file ?? undefined);
              }}
              className="absolute w-0 h-0 opacity-0 pointer-events-none"
            />
            <h6>
              Avatar <span className="text-red-600">*</span>
            </h6>
            <div className="w-full rounded-full bg-neutral-100 p-2 pl-4 flex items-center justify-between">
              <p className={`line-clamp-1 ${!value ? "text-neutral-500" : "text-black"}`}>
                {value instanceof File ? value.name : typeof value === "string" && value ? "(Previous Avatar)" : "Upload avatar here..."}
              </p>
              <label
                htmlFor="avatar"
                className="inline-block rounded-full bg-blue-100 hover:bg-blue-200/80 py-2 px-3 text-blue-600 font-medium cursor-pointer text-sm"
              >
                {value ? "Change" : "Upload"}
              </label>
            </div>
            {value && fieldState.error && <p className="text-red-500 text-xs">{fieldState.error.message}</p>}
          </div>
        )}
      />

      {/* Submit Button */}
      <div className="space-y-4">
        <button
          type="submit"
          disabled={isPending || !form.formState.isValid}
          className="w-full bg-blue-600 text-white px-4 py-3 rounded-xl hover:bg-blue-700 disabled:bg-neutral-300 font-medium"
        >
          {isPending ? "Creating..." : employeeToEdit ? "Edit Employee" : "Add Employee"}
        </button>

        {employeeToEdit && (
          <button
            type="button"
            onClick={resetForm}
            disabled={isPending}
            className="w-full px-4 py-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 font-medium"
          >
            Cancel Edit
          </button>
        )}
      </div>

      {/* General Error Message */}
      {result && !result.success && !result.errors && (
        <div className="bg-red-50 text-red-600 py-3 px-4 text-sm rounded-xl border border-red-200">{result.message}</div>
      )}
    </form>
  );
}
