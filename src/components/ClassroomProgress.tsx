/** Course progress bar as a new student sees it: nothing watched yet. */
export function ClassroomProgress({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex h-6 items-center rounded-full bg-[#e4e4e4] px-4 text-xs font-bold text-[#5f6368] ${className}`}
    >
      0%
    </div>
  );
}
