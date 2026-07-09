"use client";

import { RefObject } from "react";
import { Modal, ModalHandle } from "@/components/modal";
import { EmployeeListItem } from "../types";
import { DangerTriangle } from "@solar-icons/react-perf/Bold";
import { useDeleteEmployee } from "../hooks";

interface DeleteEmployeeModalProps {
  ref: RefObject<ModalHandle | null>;
  employee: EmployeeListItem | null;
  onClose: () => void;
}

export default function DeleteEmployeeModal({ ref, employee, onClose }: DeleteEmployeeModalProps) {
  const { mutate: deleteEmployee, isPending } = useDeleteEmployee();

  const handleDelete = () => {
    if (!employee) return;
    deleteEmployee(employee.id, {
      onSuccess: (response) => {
        if (response.success) onClose();
      },
    });
  };

  return (
    <Modal ref={ref} className="bg-white p-4 pt-6 rounded-2xl w-full max-w-md" onClose={onClose}>
      <div className="flex flex-col items-center mb-6 text-center">
        <div className="size-20 bg-red-100 grid place-content-center rounded-full text-4xl leading-none mb-4">
          <DangerTriangle size={40} color="#e7000b" />
        </div>
        <h4>Are you sure want to delete?</h4>
        <p>{employee ? employee.fullName : "Employee"} will be deleted permanently</p>
      </div>
      <div className="space-y-4">
        <button
          type="submit"
          className="w-full bg-red-600 text-white rounded-lg px-4 py-2 font-medium cursor-pointer disabled:bg-neutral-200 disabled:text-neutral-500"
          disabled={isPending}
          onClick={handleDelete}
        >
          {isPending ? "Deleting..." : "Confirm & Delete"}
        </button>
        <button
          type="button"
          className="w-full bg-white text-neutral-500 border border-neutral-300 rounded-lg px-4 py-2 font-medium cursor-pointer disabled:bg-neutral-200 disabled:text-neutral-500 disabled:border-0"
          disabled={isPending}
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </Modal>
  );
}
