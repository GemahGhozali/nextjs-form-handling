import { Box } from "@solar-icons/react-perf/BoldDuotone";

export default function EmployeeListEmpty() {
  return (
    <div className="h-96 grow p-6 flex flex-col justify-center items-center rounded-xl border border-neutral-300 border-dashed">
      <div className="grid place-content-center size-16 bg-blue-100 rounded-full mb-4">
        <Box className="text-blue-600 size-8" />
      </div>
      <h5>No employee data right now</h5>
      <p>All employee data will be displayed here</p>
    </div>
  );
}
