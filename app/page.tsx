"use client";
import { AddItemDialog } from "@/components/inventory/AddItemDialog";
import { InventoryFilters } from "@/components/inventory/InventoryFilters";
import { InventoryTable } from "@/components/inventory/InventoryTable";
import { StatsCard } from "@/components/inventory/StatCards";
import { useInventoryStore } from "@/lib/store";
import { AlertTriangle, Boxes, Package } from "lucide-react";
import { Toaster as Sonner } from "@/components/ui/sonner";

export default function Home() {
  const {
    items,
    addItem,
    updateStock,
    deleteItem,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    getTotalItems,
    getTotalStock,
    getLowStockItems,
  } = useInventoryStore();

  const handleSortOrderToggle = () => {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  return (
    <>
      <Sonner position="top-center" />
      <div className="min-h-screen bg-slate-50">
        {/* Header */}
        <header className="border-b bg-white">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="animate-fade-in">
                <h1 className="text-3xl font-bold">Manajemen Inventaris</h1>
                <p className="text-muted-foreground mt-1">
                  Kelola stok barang dengan mudah dan efisien
                </p>
              </div>
              {/* <AddItemDialog onAddItem={addItem} /> */}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8 animate-slide-up">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatsCard
              title="Total Barang"
              value={getTotalItems()}
              icon={Package}
              trend="Jumlah jenis barang"
            />
            <StatsCard
              title="Total Stok"
              value={getTotalStock()}
              icon={Boxes}
              trend="Total unit tersedia"
            />
            <StatsCard
              title="Stok Rendah"
              value={getLowStockItems()}
              icon={AlertTriangle}
              trend="Barang dengan stok < 10"
            />
          </div>

          <div className="flex justify-end mb-3">
            <AddItemDialog onAddItem={addItem} />
          </div>

          {/* Filters */}
          <div className="mb-6">
            <InventoryFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              sortOrder={sortOrder}
              onSortOrderToggle={handleSortOrderToggle}
            />
          </div>

          {/* Table */}
          <div className="bg-card rounded-lg shadow-lg border border-border/50 overflow-hidden">
            <InventoryTable
              items={items}
              onUpdateStock={updateStock}
              onDeleteItem={deleteItem}
            />
          </div>
        </main>
      </div>
    </>
  );
}
