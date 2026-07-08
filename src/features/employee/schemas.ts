import z from "zod";
import { EmploymentType, Gender } from "@/generated/prisma/enums";

export const employeeSchema = z.object({
  fullName: z.string().min(3, "Nama minimal 3 karakter").max(100, "Nama maksimal 100 karakter"),
  email: z.email("Format email tidak valid"),
  age: z.number("Umur wajib diisi").int("Umur harus angka bulat").min(18, "Umur minimal 18 tahun"),
  salary: z.number("Gaji wajib diisi").int("Gaji harus angka bulat").min(1000000, "Gaji minimal Rp 1.000.000"),
  dateOfBirth: z.date("Tanggal lahir wajib diisi dengan format yang benar"),
  gender: z.enum(Gender, "Gender harus dipilih antara 'Male' atau 'Female'"),
  employmentType: z.enum(EmploymentType),
  avatar: z.file("Avatar wajib diupload").max(2 * 1024 * 1024, "Ukuran avatar maksimal 2MB"),
});

export type EmployeeInput = z.infer<typeof employeeSchema>;
