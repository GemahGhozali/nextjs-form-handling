import { Box } from "@solar-icons/react-perf/BoldDuotone";
import { CloseCircle } from "@solar-icons/react-perf/Bold";

interface EmployeeListErrorProps {
  refetch: () => void;
}

export default function EmployeeListError({ refetch }: EmployeeListErrorProps) {
  return (
    <div className="h-96 grow p-6 flex flex-col justify-center items-center rounded-xl border border-neutral-300 border-dashed">
      <div className="grid place-content-center size-16 bg-blue-100 rounded-full mb-4 relative">
        <Box className="text-blue-600 size-8" />
        <CloseCircle className="text-red-600 size-6 absolute -top-1.25 -right-1.25" />
      </div>
      <h5>Failed to load employees</h5>
      <p>Something went wrong, please try again!</p>
      <button onClick={() => refetch()} className="px-4 py-2 bg-blue-600 text-white rounded-full font-medium mt-3">
        Try Again
      </button>
    </div>
  );
}
