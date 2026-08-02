import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  tone?: "navy" | "amber" | "leaf" | "coral";
}

const toneClasses = {
  navy: "bg-navy-50 text-navy-500",
  amber: "bg-amber-100 text-amber-400",
  leaf: "bg-leaf-500/10 text-leaf-500",
  coral: "bg-coral-500/10 text-coral-500"
};

export default function StatCard({ label, value, icon: Icon, trend, tone = "navy" }: StatCardProps) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${toneClasses[tone]}`}>
          <Icon size={19} />
        </div>
        {trend && <span className="font-mono text-xs text-leaf-500">{trend}</span>}
      </div>
      <p className="mt-4 font-display text-2xl font-bold">{value}</p>
      <p className="text-sm text-ink/55">{label}</p>
    </div>
  );
}
