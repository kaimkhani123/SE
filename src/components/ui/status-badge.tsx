const statusStyles: Record<string, string> = {
  ON_TRACK: "bg-green-100 text-green-800",
  AT_RISK: "bg-amber-100 text-amber-800",
  DELAYED: "bg-red-100 text-red-800",
  ACTIVE: "bg-blue-100 text-blue-800",
  PLANNING: "bg-gray-100 text-gray-800",
  COMPLETED: "bg-green-100 text-green-800",
  ON_HOLD: "bg-yellow-100 text-yellow-800",
  CANCELLED: "bg-red-100 text-red-800",
  TODO: "bg-gray-100 text-gray-700",
  IN_PROGRESS: "bg-blue-100 text-blue-800",
  IN_REVIEW: "bg-purple-100 text-purple-800",
  DONE: "bg-green-100 text-green-800",
  PENDING: "bg-amber-100 text-amber-800",
  APPROVED: "bg-green-100 text-green-800",
  REJECTED: "bg-red-100 text-red-800",
  OPEN: "bg-red-100 text-red-700",
  MITIGATED: "bg-green-100 text-green-700",
};

export default function StatusBadge({ status }: { status: string }) {
  const style = statusStyles[status] || "bg-gray-100 text-gray-700";
  const label = status.replace(/_/g, " ");
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${style}`}
    >
      {label}
    </span>
  );
}
