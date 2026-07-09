import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createEmployee, deleteEmployee } from "./actions";
import { getAllEmployees } from "./queries";
import { employeeSchema, EmployeeInput } from "./schemas";

export function useEmployeeForm() {
  const queryClient = useQueryClient();

  const form = useForm<EmployeeInput>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      fullName: "",
      email: "",
      age: undefined,
      salary: undefined,
      dateOfBirth: undefined,
      gender: "Male",
      employmentType: "FullTime",
      avatar: undefined,
    },
  });

  const { mutate, isPending, data } = useMutation({
    mutationFn: (data: EmployeeInput) => createEmployee(data),
    onSuccess: (response) => {
      if (!response.success && response.errors) {
        return Object.entries(response.errors).forEach(([field, message]) => {
          form.setError(field as keyof EmployeeInput, { type: "server", message: message });
        });
      }

      form.reset();
      toast.success(response.message);
      queryClient.invalidateQueries({ queryKey: ["employee"] });
    },
  });

  const onSubmit = form.handleSubmit((data) => mutate(data));

  return { form, onSubmit, isPending, result: data };
}

export function useEmployees() {
  return useQuery({
    queryKey: ["employee"],
    queryFn: getAllEmployees,
  });
}

export function useDeleteEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      return await deleteEmployee(id);
    },
    onSuccess: (response) => {
      if (!response.success) return toast.error(response.message);
      toast.success(response.message);
      queryClient.invalidateQueries({ queryKey: ["employee"] });
    },
  });
}
