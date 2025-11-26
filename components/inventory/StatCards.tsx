"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
}

export const StatsCard = ({
  title,
  value,
  icon: Icon,
  trend,
}: StatsCardProps) => {
  const colors = {
    "Total Barang": "bg-blue-500",
    "Total Stok": "bg-green-500",
    "Stok Rendah": "bg-destructive",
  };

  const bgColor =
    colors[title as keyof typeof colors] || "from-primary to-accent";

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:-translate-y-1 relative">
      <div className={`h-1 ${bgColor} absolute top-0 left-0 w-full`} />
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className={`p-2 rounded-lg ${bgColor} text-white shadow-sm`}>
          <Icon className="size-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold ">{value}</div>
        {trend && <p className="text-xs text-muted-foreground">{trend}</p>}
      </CardContent>
    </Card>
  );
};
