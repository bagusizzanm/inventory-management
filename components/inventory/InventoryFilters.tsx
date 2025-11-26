"use client";
import { Search, ArrowUpDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface InventoryFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: "name" | "stock" | "date";
  onSortByChange: (sortBy: "name" | "stock" | "date") => void;
  sortOrder: "asc" | "desc";
  onSortOrderToggle: () => void;
}

export const InventoryFilters = ({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderToggle,
}: InventoryFiltersProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Cari barang..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 bg-white border-slate-200 shadow-none"
        />
      </div>
      <div className="flex gap-2">
        <Select value={sortBy} onValueChange={onSortByChange}>
          <SelectTrigger className="w-[180px] border-0">
            <SelectValue placeholder="Urutkan berdasarkan" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name" className="text-slate-300">
              Nama
            </SelectItem>
            <SelectItem value="stock">Stok</SelectItem>
            <SelectItem value="date">Tanggal Update</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          size="icon"
          onClick={onSortOrderToggle}
          title={sortOrder === "asc" ? "Urutkan Menurun" : "Urutkan Menaik"}
        >
          <ArrowUpDown className="size-4" />
        </Button>
      </div>
    </div>
  );
};
