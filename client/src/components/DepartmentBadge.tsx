import { Badge } from "@/components/ui/badge";
import { GraduationCap, Wallet, FileCheck, ShieldAlert } from "lucide-react";

interface DepartmentBadgeProps {
  department: string;
}

export function DepartmentBadge({ department }: DepartmentBadgeProps) {
  const config = {
    academics: {
      color: "bg-purple-100 text-purple-700 hover:bg-purple-200 border-purple-200",
      icon: GraduationCap,
      label: "Academics"
    },
    finance: {
      color: "bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-emerald-200",
      icon: Wallet,
      label: "Finance"
    },
    exams: {
      color: "bg-orange-100 text-orange-700 hover:bg-orange-200 border-orange-200",
      icon: FileCheck,
      label: "Exams"
    },
    admin: {
      color: "bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200",
      icon: ShieldAlert,
      label: "Admin System"
    }
  };

  const type = department.toLowerCase() as keyof typeof config;
  const style = config[type] || config.admin;
  const Icon = style.icon;

  return (
    <Badge 
      variant="outline" 
      className={`gap-1.5 py-1 pl-2 pr-3 rounded-md font-medium border ${style.color}`}
    >
      <Icon className="w-3.5 h-3.5" />
      {style.label}
    </Badge>
  );
}
