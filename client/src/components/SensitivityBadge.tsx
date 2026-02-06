import { Badge } from "@/components/ui/badge";
import { Lock, Eye, AlertTriangle } from "lucide-react";

interface SensitivityBadgeProps {
  level: string;
}

export function SensitivityBadge({ level }: SensitivityBadgeProps) {
  const config = {
    public: {
      color: "bg-blue-50 text-blue-600 border-blue-200",
      icon: Eye,
      label: "Public"
    },
    confidential: {
      color: "bg-amber-50 text-amber-600 border-amber-200",
      icon: AlertTriangle,
      label: "Confidential"
    },
    restricted: {
      color: "bg-red-50 text-red-600 border-red-200",
      icon: Lock,
      label: "Restricted"
    }
  };

  const type = level.toLowerCase() as keyof typeof config;
  const style = config[type] || config.public;
  const Icon = style.icon;

  return (
    <Badge variant="outline" className={`gap-1.5 py-0.5 border ${style.color}`}>
      <Icon className="w-3 h-3" />
      {style.label}
    </Badge>
  );
}
