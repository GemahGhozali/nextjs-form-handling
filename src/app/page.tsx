import EmployeeForm from "@/features/employee/components/employee-form";
import EmployeeList from "@/features/employee/components/employee-list";

export default function Home() {
  return (
    <main className="p-8 flex items-start gap-8">
      <EmployeeList />
      <EmployeeForm />
    </main>
  );
}
