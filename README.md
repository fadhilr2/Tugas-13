# Task Manager

Aplikasi web untuk mencatat dan mengelola tugas. Pengguna dapat login, menambah, mencari, menandai selesai, dan menghapus tugas, serta meminta saran prioritas dari AI.

- Frontend: React, TypeScript, Tailwind CSS, Vite
- Backend: NestJS, Prisma, PostgreSQL

## Menjalankan frontend

```bash
cd frontend
npm install
npm run dev
```

Salin `.env.example` menjadi `.env` terlebih dahulu. Untuk mencoba tanpa backend, jalankan `npm run mock` di terminal lain. Server tiruan ini memakai port 3000 (sama dengan backend), berisi 500 tugas contoh, dan menerima email serta password apa pun. Fitur saran AI tidak tersedia di server tiruan.

## Unit test

```bash
cd frontend
npm test
```

Fungsi yang diuji ada di `frontend/src/utils/taskUtils.ts`:

| Fungsi | Seharusnya | Tidak seharusnya |
|---|---|---|
| `validateTitle` | Mengembalikan `''` jika judul valid, atau pesan error | Menerima judul kosong, hanya spasi, atau lebih dari 200 karakter |
| `filterTasks` | Mencari di judul dan deskripsi tanpa membedakan huruf besar/kecil | Mengubah array asli, atau error jika deskripsi `null` |
| `formatDate` | Mengubah tanggal ISO menjadi format seperti `15 Januari 2027` | Menampilkan `Invalid Date` |

![Hasil unit test](docs/screenshots/unit-test.png)

## Optimisasi performa

1. **Load more**: daftar menampilkan 20 tugas dahulu, bukan semuanya.
2. **Debounce**: pencarian baru diproses 300 ms setelah pengguna berhenti mengetik.
3. **useMemo**: hasil filter hanya dihitung ulang jika data atau kata kunci berubah.

Hasil Lighthouse (mode mobile, build produksi, 500 tugas dari server tiruan, median dari 3 kali audit):

| Metrik | Sebelum | Sesudah |
|---|---|---|
| Skor performa | 98 | 100 |
| Total Blocking Time | 170 ms | 30 ms |
| Speed Index | 1,0 s | 0,8 s |
| Jumlah elemen DOM | 4.531 | 214 |

| Sebelum | Sesudah |
|---|---|
| ![Sebelum](docs/screenshots/lighthouse-before.png) | ![Sesudah](docs/screenshots/lighthouse-after.png) |

## Tampilan

### Desktop

![Desktop](docs/screenshots/desktop.png)

### Pencarian

![Pencarian](docs/screenshots/search.png)

### Mobile

<img src="docs/screenshots/mobile.png" alt="Mobile" width="300">
