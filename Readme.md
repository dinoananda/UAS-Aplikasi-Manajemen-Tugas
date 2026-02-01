# Task Management Application (Aplikasi Manajemen Tugas)

## Fitur Utama

### 1. **CRUD Operations**
- ✅ **Create**: Menambah task baru dengan form validation
- ✅ **Read**: Menampilkan semua task dalam grid responsive
- ✅ **Update**: Mengedit task yang sudah ada
- ✅ **Delete**: Menghapus task dengan konfirmasi dialog

### 2. **Responsive Design**
- ✅ Mobile-first approach
- ✅ Grid layout yang adaptif (1 kolom di mobile, 2 di tablet, 3 di desktop)
- ✅ Navigation yang responsive
- ✅ Dialog/Modal yang mobile-friendly

### 3. **State Management**
- ✅ Custom hook `useLocalStorage` untuk mengelola state
- ✅ Real-time update tanpa refresh halaman
- ✅ Data persistence menggunakan localStorage

### 4. **Fitur Tambahan (Bonus)**
- **Search**: Pencarian task berdasarkan title/description
- **Filter**: Filter berdasarkan status (To Do, In Progress, Done)
- **Dark Mode**: Toggle antara light dan dark theme
- **Priority Badges**: Visual indicator untuk priority (Low, Medium, High)
- **Date Management**: Deadline dengan date picker
- **Delete Confirmation**: Dialog konfirmasi sebelum menghapus

## Teknologi yang Digunakan

### Frontend Framework & Library
- **React 18.2**: Library JavaScript untuk membangun UI
- **TypeScript 5.2**: Typed superset of JavaScript
- **Vite 5.0**: Build tool dan development server

### UI Framework & Components
- **Tailwind CSS 3.3**: Utility-first CSS framework
- **shadcn/ui**: High-quality React components
- **Lucide React**: Icon library

### Utilities
- **date-fns**: Library untuk manipulasi tanggal
- **clsx & tailwind-merge**: Utility untuk menggabungkan className


## Cara Menjalankan Aplikasi

### Prasyarat
Pastikan sudah terinstall:
- Node.js (v18 atau lebih baru)
- npm atau yarn

### Installation

1. **Extract folder project**
   ```bash
   cd task-management-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Jalankan development server**
   ```bash
   npm run dev
   ```

4. **Buka browser**
   ```
   http://localhost:5173
   ```

## Cara Menggunakan Aplikasi

### 1. Menambah Task Baru
- Klik tombol "Add New Task" di pojok kanan atas
- Isi form:
  - **Title**: Judul task (required)
  - **Description**: Deskripsi detail task (required)
  - **Status**: To Do / In Progress / Done
  - **Priority**: Low / Medium / High
  - **Deadline**: Tanggal deadline (required)
- Klik "Create Task"

### 2. Mengedit Task
- Klik icon edit (pensil) pada task card
- Update informasi yang diinginkan
- Klik "Update Task"

### 3. Menghapus Task
- Klik icon delete (trash) pada task card
- Konfirmasi penghapusan di dialog
- Klik "Delete"

### 4. Mencari Task
- Gunakan search box untuk mencari berdasarkan title atau description
- Search bersifat real-time

### 5. Filter Task
- Gunakan dropdown filter untuk melihat task berdasarkan status
- Pilihan: All Status, To Do, In Progress, Done

### 6. Dark Mode
- Klik icon sun/moon di navbar untuk toggle dark mode
- Preference tersimpan di localStorage

## Manajemen Data

### LocalStorage Structure
Data disimpan di localStorage dengan key: `task-management-data`

```typescript
interface Task {
  id: string;              // UUID
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  deadline: string;        // ISO date string
  createdAt: string;       // ISO date string
  updatedAt: string;       // ISO date string
}
```

### Persistensi Data
- Semua operasi CRUD langsung tersimpan ke localStorage
- Data tidak hilang saat refresh halaman
- State management menggunakan React hooks (useState)


### Soal 1: Implementasi & Responsivitas

1. **Struktur Komponen Modular**
   - Navbar: Navigation bar dengan dark mode toggle
   - TaskCard: Card component untuk menampilkan task
   - TaskForm: Form component untuk create/update
   - TaskList: Container dengan search & filter
   - Footer: Footer component
   - UI Components: Button, Card, Input, Select, Dialog, Badge, Label, Textarea

2. **Responsive Design**
   - CSS Grid untuk layout task cards
   - Flexbox untuk navbar dan form
   - Tailwind CSS utility classes
   - Mobile-first approach
   - Breakpoints: sm (640px), md (768px), lg (1024px)

3. **Tampilan Data (Read)**
   - Grid view dengan 3 kolom di desktop
   - 2 kolom di tablet
   - 1 kolom di mobile
   - Visual indicators (badges untuk status dan priority)

### Soal 2: Analisis & Integrasi API

1. **Data Management**
   - LocalStorage sebagai storage (simulasi API)
   - Helper functions di `lib/localStorage.ts`
   - Custom hook `useLocalStorage` untuk state management

2. **CRUD Implementation**
   - **Create**: Form dengan validation, UUID generation, timestamps
   - **Update**: Edit existing task dengan pre-filled form
   - **Delete**: Delete dengan confirmation dialog

3. **State Management**
   - Custom hook `useLocalStorage` menggunakan useState
   - Real-time UI update tanpa refresh
   - Automatic save ke localStorage
   - State sync antara UI dan storage
