import type { Task } from '../api';

// Memeriksa judul tugas.
// Mengembalikan pesan error, atau string kosong ('') jika judul valid.
export function validateTitle(title: string): string {
  const cleanTitle = title.trim();

  if (cleanTitle === '') {
    return 'Judul tidak boleh kosong';
  }
  if (cleanTitle.length > 200) {
    return 'Judul maksimal 200 karakter';
  }
  return '';
}

// Mencari tugas yang judul atau deskripsinya mengandung kata kunci.
// Array asli tidak diubah.
export function filterTasks(tasks: Task[], keyword: string): Task[] {
  const cleanKeyword = keyword.trim().toLowerCase();

  if (cleanKeyword === '') {
    return tasks;
  }

  return tasks.filter((task) => {
    const title = task.title.toLowerCase();
    const description = (task.description ?? '').toLowerCase();
    return title.includes(cleanKeyword) || description.includes(cleanKeyword);
  });
}

// Mengubah tanggal ISO menjadi format Indonesia, contoh: "15 Januari 2027".
// Mengembalikan '-' jika tanggal kosong atau tidak valid.
export function formatDate(value: string | null): string {
  if (!value) {
    return '-';
  }

  const date = new Date(value);
  if (isNaN(date.getTime())) {
    return '-';
  }

  // Tenggat disimpan sebagai jam 00:00 UTC, jadi dibaca sebagai UTC juga
  // agar tanggalnya tidak bergeser di zona waktu lain.
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
