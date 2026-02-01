# Cara Penggunaan Aplikasi

## Langkah-Langkah Setup dan Menjalankan

### 1. Persiapan Awal

Pastikan komputer Anda sudah terinstall:
- **Node.js** versi 18 atau lebih baru
  - Download di: https://nodejs.org/
  - Cek instalasi: buka CMD/Terminal, ketik `node --version`

### 2. Extract dan Install

```bash
# Masuk ke folder project
cd task-management-app

# Install semua dependencies
npm install
```

Proses install akan memakan waktu beberapa menit. Tunggu sampai selesai.

### 3. Menjalankan Aplikasi

```bash
# Jalankan development server
npm run dev
```

Setelah perintah di atas, akan muncul URL seperti:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Buka browser dan akses: **http://localhost:5173/**

---

## Cara Menggunakan Aplikasi

### A. Menambah Task Baru

1. Klik tombol **"Add New Task"** (biru, pojok kanan atas)
2. Akan muncul dialog form
3. Isi semua field:
   - **Title**: Judul task (wajib diisi)
   - **Description**: Penjelasan detail (wajib diisi)
   - **Status**: Pilih status (To Do/In Progress/Done)
   - **Priority**: Pilih prioritas (Low/Medium/High)
   - **Deadline**: Pilih tanggal deadline
4. Klik tombol **"Create Task"**
5. Task baru akan langsung muncul di grid

### B. Edit/Update Task

1. Pada task card yang ingin diedit, klik icon **pensil** (Edit)
2. Dialog form akan muncul dengan data yang sudah terisi
3. Ubah field yang diinginkan
4. Klik **"Update Task"**
5. Perubahan langsung tersimpan dan tampil

### C. Hapus Task

1. Pada task card yang ingin dihapus, klik icon **tong sampah** (Delete)
2. Akan muncul dialog konfirmasi
3. Baca konfirmasi dengan teliti
4. Klik **"Delete"** untuk menghapus, atau **"Cancel"** untuk batal
5. Task akan hilang dari daftar jika di-delete

### D. Cari Task (Search)

1. Lihat di bagian atas list, ada search box dengan icon kaca pembesar
2. Ketik kata kunci (bisa dari title atau description)
3. Hasil pencarian akan langsung muncul (real-time)
4. Hapus text di search box untuk melihat semua task lagi

### E. Filter Berdasarkan Status

1. Di sebelah kanan search box, ada dropdown filter
2. Pilih status yang ingin ditampilkan:
   - **All Status**: Tampilkan semua task
   - **To Do**: Hanya task yang belum dikerjakan
   - **In Progress**: Hanya task yang sedang dikerjakan
   - **Done**: Hanya task yang sudah selesai
3. Angka di dalam kurung menunjukkan jumlah task per status

### F. Dark Mode

1. Di navbar (atas), ada icon bulan/matahari
2. Klik icon tersebut untuk toggle antara light dan dark mode
3. Preferensi Anda akan tersimpan otomatis

---

## Penyimpanan Data

### LocalStorage

- Semua data task tersimpan di **localStorage browser**
- Data **TIDAK** akan hilang saat:
  - Refresh halaman
  - Tutup tab
  - Tutup browser
  - Matikan komputer

- Data **AKAN** hilang jika:
  - Clear browser data/cache
  - Uninstall browser
  - Ganti browser lain

### Melihat Data di Browser

Untuk melihat data yang tersimpan (opsional, untuk pembelajaran):

1. Buka **Developer Tools** (F12 atau Ctrl+Shift+I)
2. Pilih tab **Application** (Chrome) atau **Storage** (Firefox)
3. Di sidebar kiri, expand **Local Storage**
4. Klik domain `http://localhost:5173`
5. Cari key dengan nama: `task-management-data`

---
