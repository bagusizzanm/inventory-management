export interface InventoryItem {
  id: string;
  name: string;
  stock: number;
  lastUpdated: Date;
}

export type ItemFormData = {
  name: string;
  stock: number;
};
