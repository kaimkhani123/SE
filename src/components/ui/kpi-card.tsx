interface KPICardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  color: "blue" | "red" | "amber" | "green" | "purple";
}

const colorStyles: Record<string, { border: string; bg: string }> = {
  blue: { border: "border-blue-500", bg: "bg-blue-50" },
  red: { border: "border-red-500", bg: "bg-red-50" },
  amber: { border: "border-amber-500", bg: "bg-amber-50" },
  green: { border: "border-green-500", bg: "bg-green-50" },
  purple: { border: "border-purple-500", bg: "bg-purple-50" },
};

const trendIcons = { up: "↑", down: "↓", neutral: "→" };
const trendColors = {
  up: "text-green-600",
  down: "text-red-600",
  neutral: "text-gray-500",
};

export default function KPICard({
  title,
  value,
  change,
  trend = "neutral",
  color,
}: KPICardProps) {
  const style = colorStyles[color];
  return (
    <div
      className={`rounded-lg border-l-4 ${style.border} ${style.bg} p-4 shadow-sm`}
    >
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="mt-1 text-3xl font-bold text-gray-900">{value}</p>
      {change && (
        <p className={`mt-1 text-xs ${trendColors[trend]}`}>
          {trendIcons[trend]} {change}
        </p>
      )}
    </div>
  );
}
