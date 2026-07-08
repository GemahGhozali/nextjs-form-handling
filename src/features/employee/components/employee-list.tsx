"use client";

import { useQuery } from "@tanstack/react-query";
import { getAllEmployees } from "../queries";
import EmployeeListSkeleton from "./employee-list-skeleton";
import EmployeeListEmpty from "./employee-list-empty";
import EmployeeListError from "./employee-list-error";
import EmployeeCard from "./employee-card";

export default function EmployeeList() {
  const { data, isPending, isFetching, isError, refetch } = useQuery({
    queryKey: ["employee"],
    queryFn: getAllEmployees,
  });

  const renderEmployees = () => {
    if (isPending || isFetching) return <EmployeeListSkeleton />;

    if (isError) return <EmployeeListError refetch={refetch} />;

    if (data.length === 0) return <EmployeeListEmpty />;

    return (
      <div className="grid gap-6">
        {data.map((employee) => (
          <EmployeeCard key={employee.id} employee={employee} />
        ))}
      </div>
    );
  };

  return (
    <div className="flex-2 flex flex-col gap-6 p-6 bg-white rounded-4xl shadow-sm">
      <div className="space-y-1">
        <h2>Employees</h2>
        <p>List of all employee data</p>
      </div>
      {renderEmployees()}
    </div>
  );
}
