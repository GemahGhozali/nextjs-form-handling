import z from "zod";
import { EmploymentType, Gender } from "@/generated/prisma/enums";

const AvatarSchema = z
  .file("Avatar is required")
  .max(2 * 1024 * 1024, "Maximal size is 2 MB")
  .mime(["image/jpeg", "image/jpg", "image/png", "image/webp"]);

export const employeeSchema = z.object({
  fullName: z.string().min(3, "Name must have around 3 - 100 characters").max(100, "Name must have around 3 - 100 characters"),
  email: z.email("Invalid email format"),
  salary: z.number("Salary is required").int("Salary must a whole number").min(1000000, "Salary minimal is Rp 1.000.000"),
  dateOfBirth: z.date("Date of birth must filled with correct format"),
  gender: z.enum(Gender, "Gender must be 'Male' or 'Female'"),
  employmentType: z.enum(EmploymentType, "Employment type must 'Full Time', 'Part Time' or 'Contract'"),
  avatar: z.union([AvatarSchema, z.string()]),
});

export type EmployeeInput = z.infer<typeof employeeSchema>;
