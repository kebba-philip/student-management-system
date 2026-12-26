export default function Alert({ type = "info", message, onClose }) {
  if (!message) return null;
  const styles = {
    info: "bg-blue-50 text-blue-800 border-blue-200",
    success: "bg-green-50 text-green-800 border-green-200",
    error: "bg-red-50 text-red-800 border-red-200",
    warning: "bg-yellow-50 text-yellow-800 border-yellow-200",
  };
  return (
    <div
      className={`rounded-lg border px-4 py-3 flex justify-between items-center gap-4 ${styles[type]}`}
    >
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="text-lg font-bold opacity-60 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          aria-label="dismiss"
        >
          ×
        </button>
      )}
    </div>
  );
}
