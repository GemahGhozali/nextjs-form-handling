import { getAllEmployees } from "./queries";

export type EmployeeList = Awaited<ReturnType<typeof getAllEmployees>>;
export type EmployeeListItem = EmployeeList[number];
