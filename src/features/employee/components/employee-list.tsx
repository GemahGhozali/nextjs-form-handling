"use client";

import { useRef } from "react";
import { useEmployees } from "../hooks";
import { EmployeeListItem } from "../types";
import { ModalHandle } from "@/components/modal";
import EmployeeCard from "./employee-card";
import EmployeeListSkeleton from "./employee-list-skeleton";
import EmployeeListEmpty from "./employee-list-empty";
import EmployeeListError from "./employee-list-error";
import DeleteEmployeeModal from "./delete-employee-modal";

interface EmployeeListProps {
  selectedEmployee?: EmployeeListItem;
  onSelectEmployee: (employee: EmployeeListItem | undefined) => void;
}

export default function EmployeeList({ selectedEmployee, onSelectEmployee }: EmployeeListProps) {
  const { data, isPending, isFetching, isError, refetch } = useEmployees();

  const deleteModalRef = useRef<ModalHandle>(null);

  const handleOpenDeleteModal = (employee: EmployeeListItem) => {
    onSelectEmployee(employee);
    deleteModalRef.current?.openModal();
  };

  const handleCloseDeleteModal = () => {
    onSelectEmployee(undefined);
    deleteModalRef.current?.closeModal();
  };

  const renderEmployees = () => {
    if (isPending || isFetching) return <EmployeeListSkeleton />;

    if (isError) return <EmployeeListError refetch={refetch} />;

    if (data.length === 0) return <EmployeeListEmpty />;

    return (
      <div className="grid gap-6">
        {data.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            onEdit={() => onSelectEmployee(employee)}
            onDelete={() => handleOpenDeleteModal(employee)}
          />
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
