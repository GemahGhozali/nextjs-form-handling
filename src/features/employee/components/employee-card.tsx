import Image from "next/image";
import { EmployeeListItem } from "../types";
import { PenNewSquare, TrashBinTrash } from "@solar-icons/react-perf/Outline";

interface EmployeeCardProps {
  employee: EmployeeListItem;
  onDelete: () => void;
  onEdit: () => void;
}

export default function EmployeeCard({ employee, onDelete, onEdit }: EmployeeCardProps) {
  return (
    <div className="p-4 bg-white border border-neutral-300 rounded-xl flex justify-between items-end">
      <div className="flex items-center gap-4">
        <Image src={employee.avatar} alt={employee.fullName} width={60} height={60} className="size-[60px] rounded-full object-cover shrink-0" />
        <div>
          <h5>{employee.fullName}</h5>
          <p>{employee.email}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <button
          className="size-12 grid place-content-center rounded-full bg-neutral-100 hover:bg-blue-100 group transition-colors duration-300"
          onClick={onEdit}
        >
          <PenNewSquare className="size-4 group-hover:text-blue-600 transition-colors duration-300" strokeWidth={100} />
        </button>
        <button
          className="size-12 grid place-content-center rounded-full bg-neutral-100 hover:bg-red-100 group transition-colors duration-300"
          onClick={onDelete}
        >
          <TrashBinTrash className="size-4 group-hover:text-red-600 transition-colors duration-300" strokeWidth={100} />
        </button>
      </div>
    </div>
  );
}
