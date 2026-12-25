export default function Spinner({ size = "md" }) {
  const sizes = { sm: "h-5 w-5", md: "h-10 w-10", lg: "h-16 w-16" };
  return (
    <div className="flex justify-center items-center py-10">
      <div
        className={`${sizes[size]} border-4 border-slate-300 border-t-blue-600 rounded-full animate-spin`}
      />
    </div>
  );
}
