# 📦 Inventory Management Dashboard NEXTJS

Aplikasi **Manajemen Inventaris Barang** yang dibangun menggunakan **Next.js App Router**, **TypeScript**, **TailwindCSS**, **shadcn/ui**, dan **React Hooks**.  
Proyek ini dibuat sebagai jawaban untuk **Tes Frontend Developer** sesuai ketentuan yang diberikan.

## 🚀 Fitur Utama

### 1. List Barang

- Tabel inventaris dengan tampilan modern (shadcn/ui)
- Menampilkan nama barang, stok, status, tanggal update terakhir, aksi

### 2. Tambah Barang Baru

- Dialog (Modal) shadcn/ui
- Validasi form (zod)
- Update realtime tanpa reload

### 3. Update Stok Barang

- Tambah stok
- Kurangi stok
- Validasi stok tidak negatif

### 4. Filter & Sorting

- Search realtime
- Sort by nama, stok, atau tanggal
- Sort order ASC/DESC

### 5. Statistik Inventaris

- StatCards dengan ringkasan data

---

## 🛠️ Teknologi

- Next.js 16 App Router
- TypeScript
- TailwindCSS
- shadcn/ui
- react-hook-form + zod
- lucide-react
- moment.js
- sonner (toast notification)

---

## 📂 Struktur Folder

```
inventory-app/
│
├── app/
│   └── page.tsx
│   └── layout.tsx
├──components
│   └── inventory/
│       ├── InventoryTable.tsx
│       ├── InventoryFilters.tsx
│       ├── AddItemDialog.tsx
│       ├── StatCards.tsx
├── ui                              # shadcn/ui components ui
├── NavLinks.tsx
│
├── lib/
│   └── item.ts
│   └── store.ts
│   └── utils.ts
│
└── public/
```

---

## ⚙️ Menjalankan Proyek

1. Download project : https://github.com/bagusizzanm/inventory-management
2. Install dependency :
   ```bash
   npm install
   npm run dev
   ```
3. Lalu buka: http://localhost:3000/

## 📊 Penjelasan Komponen

#### AddItemDialog : Form tambah barang, validasi, toast.

#### InventoryFilters : Search + sorting.

#### InventoryTable : Tabel utama + aksi stok + dialog hapus.

#### StatCards : UI untuk card.

---
