"use server";

import prisma from "@/libs/prisma";

export async function getAllEmployees() {
  try {
    return prisma.employee.findMany({
      select: {
        id: true,
        fullName: true,
        email: true,
        avatar: true,
        gender: true,
        employmentType: true,
      },
    });
  } catch (error) {
    console.log(error);
    throw new Error("Terjadi kesalahan pada server!");
  }
}
