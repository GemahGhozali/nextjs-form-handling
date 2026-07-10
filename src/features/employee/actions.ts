"use server";

import prisma from "@/libs/prisma";
import { deleteFile, uploadFile } from "@/utils/file";
import { formatZodError } from "@/libs/zod";
import { employeeSchema, EmployeeInput } from "./schemas";
import { ActionResponse } from "@/types";

export async function createEmployee(data: EmployeeInput): Promise<ActionResponse> {
  try {
    const validated = employeeSchema.safeParse(data);

    if (!validated.success) {
      return {
        success: false,
        message: "Employee data not valid!",
        errors: formatZodError(validated.error),
      };
    }

    const validData = validated.data;

    const emailExist = await prisma.employee.findUnique({ where: { email: validData.email } });

    if (emailExist) {
      return {
        success: false,
        message: "Failed to create new employee!",
        errors: {
          email: "Email already registered, please try different email.",
        },
      };
    }

    const avatar = await uploadFile({ file: validData.avatar, uploadPath: "/uploads/images/" });
    await prisma.employee.create({ data: { ...validData, avatar } });

    return { success: true, message: `Employee successfully created!` };
  } catch (error) {
    console.error("Server Error:", error);
    return { success: false, message: "Something went wrong in server!" };
  }
}

export async function editEmployee(id: number, data: EmployeeInput): Promise<ActionResponse> {
  try {
    const validated = employeeSchema.safeParse(data);

    if (!validated.success) {
      return {
        success: false,
        message: "Employee data not valid!",
        errors: formatZodError(validated.error),
      };
    }

    const validData = validated.data;

    const currentEmployee = await prisma.employee.findUnique({ where: { id } });

    if (!currentEmployee) return { success: false, message: "Employee not found!" };

    const emailExist = await prisma.employee.findFirst({ where: { email: validData.email, id: { not: id } } });

    if (emailExist) {
      return {
        success: false,
        message: "Failed to edit employee!",
        errors: {
          email: "Email already registered, please try different email.",
        },
      };
    }

    let finalAvatarPath = currentEmployee.avatar;

    if (validData.avatar instanceof File) {
      await deleteFile(currentEmployee.avatar);
      finalAvatarPath = await uploadFile({ file: validData.avatar, uploadPath: "/uploads/images/" });
    }

    await prisma.employee.update({ where: { id }, data: { ...validData, avatar: finalAvatarPath } });

    return { success: true, message: "Employee successfully edited!" };
  } catch (error) {
    console.error("Server Error:", error);
    return { success: false, message: "Something went wrong in server!" };
  }
}

export async function deleteEmployee(id: number) {
  try {
    const user = await prisma.employee.findUnique({ where: { id } });

    if (!user) {
      return { success: false, message: "Employee not found! Invalid ID." };
    }

    await deleteFile(user.avatar);
    await prisma.employee.deleteMany({ where: { id } });

    return { success: true, message: `Employee successfully deleted!` };
  } catch (error) {
    console.error("Server Error:", error);
    return { success: false, message: "Something went wrong in server!" };
  }
}
