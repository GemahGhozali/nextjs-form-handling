"use client";

import { useRef, useState } from "react";
import { useEmployees } from "../hooks";
import { EmployeeListItem } from "../types";
import { ModalHandle } from "@/components/modal";
import EmployeeCard from "./employee-card";
import EmployeeListSkeleton from "./employee-list-skeleton";
import EmployeeListEmpty from "./employee-list-empty";
import EmployeeListError from "./employee-list-error";
import DeleteEmployeeModal from "./delete-employee-modal";

export default function EmployeeList() {
  const { data, isPending, isFetching, isError, refetch } = useEmployees();

  const deleteModalRef = useRef<ModalHandle>(null);

  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeListItem | null>(null);

  const handleOpenDeleteModal = (employee: EmployeeListItem) => {
    setSelectedEmployee(employee);
    deleteModalRef.current?.openModal();
  };

  const handleCloseDeleteModal = () => {
    setSelectedEmployee(null);
    deleteModalRef.current?.closeModal();
  };

  const renderEmployees = () => {
    if (isPending || isFetching) return <EmployeeListSkeleton />;

    if (isError) return <EmployeeListError refetch={refetch} />;

    if (data.length === 0) return <EmployeeListEmpty />;

    return (
      <div className="grid gap-6">
        {data.map((employee) => (
          <EmployeeCard key={employee.id} employee={employee} onDelete={() => handleOpenDeleteModal(employee)} />
        ))}
      </div>
    );
  };

  return (
    <>
      <div className="flex-2 flex flex-col gap-6 p-6 bg-white rounded-4xl shadow-sm">
        <div className="space-y-1">
          <h2>Employees</h2>
          <p>List of all employee data</p>
        </div>
        {renderEmployees()}
      </div>
      <DeleteEmployeeModal ref={deleteModalRef} employee={selectedEmployee} onClose={handleCloseDeleteModal} />
    </>
  );
}
