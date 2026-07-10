"use client";

import { useState } from "react";
import { EmployeeListItem } from "../types";
import EmployeeList from "./employee-list";
import EmployeeForm from "./employee-form";

export default function EmployeeContent() {
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeListItem | undefined>(undefined);

  const handleResetEmployeeState = () => setSelectedEmployee(undefined);

  return (
    <>
      <EmployeeList selectedEmployee={selectedEmployee} onSelectEmployee={setSelectedEmployee} />
      <EmployeeForm employeeToEdit={selectedEmployee} resetEmployeeState={handleResetEmployeeState} />
    </>
  );
}
