import { useState, useCallback } from "react";
import { InventoryItem } from "@/lib/item";

const initialItems: InventoryItem[] = [
  {
    id: "1",
    name: "Laptop Dell XPS 13",
    stock: 25,
    lastUpdated: new Date("2025-01-15"),
  },
  {
    id: "2",
    name: "Mouse Logitech MX Master",
    stock: 50,
    lastUpdated: new Date("2025-01-10"),
  },
  {
    id: "3",
    name: "Keyboard Mechanical RGB",
    stock: 15,
    lastUpdated: new Date("2025-01-12"),
  },
  {
    id: "4",
    name: "Monitor LG 27 inch",
    stock: 8,
    lastUpdated: new Date("2025-01-08"),
  },
  {
    id: "5",
    name: "USB-C Hub Multiport",
    stock: 30,
    lastUpdated: new Date("2025-01-14"),
  },
];

export const useInventoryStore = () => {
  const [items, setItems] = useState<InventoryItem[]>(initialItems);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "stock" | "date">("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const addItem = useCallback((name: string, stock: number) => {
    const newItem: InventoryItem = {
      id: Date.now().toString(),
      name,
      stock,
      lastUpdated: new Date(),
    };
    setItems((prev) => [...prev, newItem]);
  }, []);

  const updateStock = useCallback((id: string, change: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newStock = Math.max(0, item.stock + change);
          return {
            ...item,
            stock: newStock,
            lastUpdated: new Date(),
          };
        }
        return item;
      })
    );
  }, []);

  const deleteItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const getFilteredAndSortedItems = useCallback(() => {
    let filtered = items;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort items
    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "stock":
          comparison = a.stock - b.stock;
          break;
        case "date":
          comparison = a.lastUpdated.getTime() - b.lastUpdated.getTime();
          break;
      }

      return sortOrder === "asc" ? comparison : -comparison;
    });

    return sorted;
  }, [items, searchQuery, sortBy, sortOrder]);

  const getTotalItems = useCallback(() => items.length, [items]);

  const getTotalStock = useCallback(
    () => items.reduce((sum, item) => sum + item.stock, 0),
    [items]
  );

  const getLowStockItems = useCallback(
    () => items.filter((item) => item.stock < 10).length,
    [items]
  );

  return {
    items: getFilteredAndSortedItems(),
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
  };
};
