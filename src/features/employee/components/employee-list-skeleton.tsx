export default function EmployeeListSkeleton() {
  return (
    <div className="grid gap-6">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="p-4 bg-white border border-gray-300 rounded-xl flex justify-between items-end">
          <div className="flex items-center gap-4">
            <div className="size-[60px] bg-gray-100 rounded-full animate-pulse duration-100"></div>
            <div className="space-y-2">
              <div className="h-6 w-32 bg-gray-100 rounded-sm animate-pulse duration-100"></div>
              <div className="h-3.5 w-64 bg-gray-100 rounded-sm animate-pulse duration-100"></div>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="size-12 rounded-full bg-gray-100 animate-pulse"></div>
            <div className="size-12 rounded-full bg-gray-100 animate-pulse"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
