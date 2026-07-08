"use server";

import prisma from "@/libs/prisma";
import { uploadFile } from "@/utils/file";
import { formatZodError } from "@/libs/zod";
import { employeeSchema, EmployeeInput } from "./schemas";
import { ActionResponse } from "@/types";

export async function createEmployee(data: EmployeeInput): Promise<ActionResponse> {
  try {
    const validated = employeeSchema.safeParse(data);

    if (!validated.success) {
      return {
        success: false,
        message: "Data yang dikirim tidak valid!",
        errors: formatZodError(validated.error),
      };
    }

    const validData = validated.data;

    const emailExist = await prisma.employee.findUnique({ where: { email: validData.email } });

    if (emailExist) {
      return {
        success: false,
        message: "Gagal menambah karyawan baru!",
        errors: {
          email: "Email sudah terdaftar, silahkan coba email lain",
        },
      };
    }

    const avatar = await uploadFile({ file: validData.avatar, uploadPath: "/uploads/images/" });

    await prisma.employee.create({ data: { ...validData, avatar } });

    return { success: true, message: `Karyawan berhasil ditambahkan!` };
  } catch (error) {
    console.error("Server Error:", error);
    return { success: false, message: "Terjadi kesalahan pada server!" };
  }
}
