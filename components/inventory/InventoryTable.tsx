"use client";

import moment from "moment";
import { Plus, Minus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import { InventoryItem } from "@/lib/item";

interface InventoryTableProps {
  items: InventoryItem[];
  onUpdateStock: (id: string, change: number) => void;
  onDeleteItem: (id: string) => void;
}

export const InventoryTable = ({
  items,
  onUpdateStock,
  onDeleteItem,
}: InventoryTableProps) => {
  const handleAddStock = (id: string) => {
    onUpdateStock(id, 1);
    toast.success("Stok berhasil ditambahkan");
  };

  const handleReduceStock = (id: string, currentStock: number) => {
    if (currentStock > 0) {
      onUpdateStock(id, -1);
      toast.success("Stok berhasil dikurangi");
    } else {
      toast.error("Stok sudah habis");
    }
  };

  const handleDelete = (id: string) => {
    onDeleteItem(id);
    toast.success("Barang berhasil dihapus");
  };

  const getStockBadge = (stock: number) => {
    if (stock === 0) {
      return (
        <Badge className="bg-red-100 text-red-700 hover:shadow-sm transition-shadow">
          Habis
        </Badge>
      );
    } else if (stock < 10) {
      return (
        <Badge className="bg-amber-100  text-amber-700 hover:shadow-sm transition-shadow">
          Stok Rendah
        </Badge>
      );
    } else {
      return (
        <Badge className="bg-teal-100 text-teal-700 hover:shadow-sm transition-shadow">
          Tersedia
        </Badge>
      );
    }
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-muted-foreground text-lg">
          Tidak ada barang ditemukan
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          Coba ubah kata kunci pencarian atau tambahkan barang baru
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-100">
            <TableHead className="font-semibold">Nama Barang</TableHead>
            <TableHead className="text-center font-semibold">Status</TableHead>
            <TableHead className="text-center font-semibold">Stok</TableHead>
            <TableHead className="font-semibold">Update Terakhir</TableHead>
            <TableHead className="text-center font-semibold">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow
              key={item.id}
              className="hover:bg-slate-50 transition-colors"
            >
              <TableCell className="font-medium">{item.name}</TableCell>
              <TableCell className="text-center">
                {getStockBadge(item.stock)}
              </TableCell>
              <TableCell className="text-center">
                <span className="font-semibold text-lg">{item.stock}</span>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {moment(item.lastUpdated).format("DD MMMM YYYY HH:mm")}
              </TableCell>
              <TableCell className="text-center">
                <div className="flex justify-center gap-2">
                  <Button
                    size="sm"
                    onClick={() => handleAddStock(item.id)}
                    className="gap-1 bg-blue-400 hover:bg-blue-500 transition-all"
                  >
                    <Plus className="size-3" />
                    Tambah
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleReduceStock(item.id, item.stock)}
                    className="gap-1 bg-amber-50 text-amber-700 hover:bg-amber-100 transition-all "
                    disabled={item.stock === 0}
                  >
                    <Minus className="size-3" />
                    Kurangi
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        size="sm"
                        variant="destructive"
                        className="gap-1 hover:bg-red-700"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Hapus Barang?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Apakah Anda yakin ingin menghapus "{item.name}" dari
                          inventaris? Tindakan ini tidak dapat dibatalkan.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Batal</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(item.id)}
                        >
                          Hapus
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
