export default function Spinner({ size = "md" }) {
  const sizes = { sm: "h-5 w-5", md: "h-10 w-10", lg: "h-16 w-16" };
  return (
    <div className="flex justify-center items-center py-12">
      <div
        className={`${sizes[size]} border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin`}
      />
    </div>
  );
}
