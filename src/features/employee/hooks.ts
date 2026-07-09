import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createEmployee, deleteEmployee } from "./actions";
import { getAllEmployees } from "./queries";
import { employeeSchema, EmployeeInput } from "./schemas";
import { ActionResponse } from "@/types";

export function useEmployeeForm() {
  const queryClient = useQueryClient();

  const form = useForm<EmployeeInput>({
    resolver: zodResolver(employeeSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      salary: undefined,
      dateOfBirth: undefined,
      gender: "Male",
      employmentType: "FullTime",
      avatar: undefined,
    },
  });

  const { mutate, isPending, data } = useMutation({
    mutationFn: async (data: EmployeeInput) => {
      const response = await createEmployee(data);
      if (!response.success) throw response;
      return response;
    },

    onSuccess: (response) => {
      form.reset();
      toast.success(response.message);
      queryClient.invalidateQueries({ queryKey: ["employee"] });
    },

    onError: (response: ActionResponse) => {
      if (response.errors) {
        Object.entries(response.errors).forEach(([field, message]) => {
          form.setError(field as keyof EmployeeInput, { type: "server", message: message });
        });
      }

      toast.error(response.message);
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
      const response = await deleteEmployee(id);
      if (!response.success) throw response;
      return response;
    },

    onSuccess: (response) => {
      toast.success(response.message);
      queryClient.invalidateQueries({ queryKey: ["employee"] });
    },

    onError: (response: ActionResponse) => toast.error(response.message),
  });
}
