import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createEmployee, deleteEmployee, editEmployee } from "./actions";
import { getAllEmployees } from "./queries";
import { employeeSchema, EmployeeInput } from "./schemas";
import { ActionResponse } from "@/types";
import { EmployeeListItem } from "./types";

interface UseEmployeeFormParams {
  employeeToEdit?: EmployeeListItem;
  resetEmployeeState: () => void;
}

export function getEmployeeDefaultValues(employeeToEdit?: EmployeeListItem) {
  return {
    fullName: employeeToEdit?.fullName ?? "",
    email: employeeToEdit?.email ?? "",
    salary: employeeToEdit?.salary ?? undefined,
    dateOfBirth: employeeToEdit?.dateOfBirth ?? undefined,
    gender: employeeToEdit?.gender ?? "Male",
    employmentType: employeeToEdit?.employmentType ?? "FullTime",
    avatar: employeeToEdit?.avatar ?? undefined,
  };
}

export function useEmployeeForm({ employeeToEdit, resetEmployeeState }: UseEmployeeFormParams) {
  const queryClient = useQueryClient();

  // Form Hook
  const form = useForm<EmployeeInput>({
    resolver: zodResolver(employeeSchema),
    mode: "onTouched",
    defaultValues: getEmployeeDefaultValues(),
  });

  // Mutation Hook
  const { mutate, isPending, data } = useMutation({
    mutationFn: async (data: EmployeeInput) => {
      const response = employeeToEdit ? await editEmployee(employeeToEdit.id, data) : await createEmployee(data);
      if (!response.success) throw response;
      return response;
    },
    onSuccess: (response) => {
      resetForm();
      toast.success(response.message);
      queryClient.invalidateQueries({ queryKey: ["employee"] });
    },
    onError: (response: ActionResponse) => {
      toast.error(response.message);
      if (response.errors) {
        Object.entries(response.errors).forEach(([field, message]) => {
          form.setError(field as keyof EmployeeInput, { type: "server", message });
        });
      }
    },
  });

  const resetForm = () => {
    form.reset(getEmployeeDefaultValues());
    resetEmployeeState();
  };

  const onSubmit = form.handleSubmit((data) => mutate(data));

  useEffect(() => {
    if (employeeToEdit) form.reset(getEmployeeDefaultValues(employeeToEdit));
  }, [employeeToEdit, form]);

  return { onSubmit, resetForm, form, isPending, result: data };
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
