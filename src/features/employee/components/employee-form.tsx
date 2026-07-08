"use client";

import { useEmployeeForm } from "@/features/employee/hooks";

export default function EmployeeForm() {
  const { form, onSubmit, isPending, result } = useEmployeeForm();

  const {
    register,
    setValue,
    formState: { errors, isValid, isDirty },
  } = form;

  return (
    <form onSubmit={onSubmit} className="flex-1 space-y-6 p-6 bg-white rounded-4xl shadow-sm">
      {/* Full Name */}
      <div className="space-y-1.5">
        <label className="block text-sm font-medium">Fullname</label>
        <input
          {...register("fullName")}
          disabled={isPending}
          className="w-full rounded-full bg-neutral-100 py-3 px-4"
          placeholder="Enter fullname here..."
        />
        {errors.fullName && <p className="text-red-500 text-xs">{errors.fullName.message}</p>}
      </div>

      {/* Email */}
      <div className="space-y-1.5">
        <label className="block text-sm font-medium">Email Address</label>
        <input
          type="email"
          {...register("email")}
          disabled={isPending}
          className="w-full rounded-full bg-neutral-100 py-3 px-4"
          placeholder="Enter email address here..."
        />
        {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
      </div>

      {/* Age & Salary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Age</label>
          <input
            type="number"
            {...register("age", { valueAsNumber: true })}
            disabled={isPending}
            className="w-full rounded-full bg-neutral-100 py-3 px-4"
            placeholder="Enter age here..."
          />
          {errors.age && <p className="text-red-500 text-xs">{errors.age.message}</p>}
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Salary</label>
          <input
            type="number"
            {...register("salary", { valueAsNumber: true })}
            disabled={isPending}
            className="w-full rounded-full bg-neutral-100 py-3 px-4"
            placeholder="Enter salary here..."
          />
          {errors.salary && <p className="text-red-500 text-xs">{errors.salary.message}</p>}
        </div>
      </div>

      {/* Date of Birth */}
      <div className="space-y-1.5">
        <label className="block text-sm font-medium">Date Of Birth</label>
        <input
          type="date"
          {...register("dateOfBirth", { valueAsDate: true })}
          disabled={isPending}
          className="w-full rounded-full bg-neutral-100 py-3 px-4"
        />
        {errors.dateOfBirth && <p className="text-red-500 text-xs">{errors.dateOfBirth.message}</p>}
      </div>

      {/* Gender */}
      <div className="space-y-1.5">
        <label className="block text-sm font-medium">Gender</label>
        <div className="flex gap-4 mt-1">
          <label className="flex items-center gap-1">
            <input type="radio" value="Male" {...register("gender")} disabled={isPending} /> Male
          </label>
          <label className="flex items-center gap-1">
            <input type="radio" value="Female" {...register("gender")} disabled={isPending} /> Female
          </label>
        </div>
        {errors.gender && <p className="text-red-500 text-xs">{errors.gender.message}</p>}
      </div>

      {/* Employment Type */}
      <div className="space-y-1.5">
        <label className="block text-sm font-medium">Employment Status</label>
        <select {...register("employmentType")} disabled={isPending} className="w-full rounded-full bg-neutral-100 py-3 px-4">
          <option value="FullTime">Full Time</option>
          <option value="PartTime">Part Time</option>
          <option value="Contract">Contract</option>
        </select>
        {errors.employmentType && <p className="text-red-500 text-xs">{errors.employmentType.message}</p>}
      </div>

      {/* Avatar File Input */}
      <div className="space-y-1.5">
        <label className="block text-sm font-medium">Avatar</label>
        <input
          type="file"
          accept="image/*"
          disabled={isPending}
          onChange={(e) => {
            const file = e.target.files?.[0];
            setValue("avatar", file as File, { shouldValidate: true });
          }}
          className="w-full rounded-full bg-neutral-100 py-3 px-4"
        />
        {errors.avatar && <p className="text-red-500 text-xs">{errors.avatar.message}</p>}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isPending || !isValid || !isDirty}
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
