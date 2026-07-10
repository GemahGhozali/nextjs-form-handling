"use server";

import prisma from "@/libs/prisma";

export async function getAllEmployees() {
  try {
    return prisma.employee.findMany({
      omit: { createdAt: true, updatedAt: true },
      orderBy: { createdAt: "asc" },
    });
  } catch (error) {
    console.log(error);
    throw new Error("Terjadi kesalahan pada server!");
  }
}
