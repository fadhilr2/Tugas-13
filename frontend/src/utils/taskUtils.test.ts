import { describe, expect, test } from 'vitest';
import type { Task } from '../api';
import { filterTasks, formatDate, validateTitle } from './taskUtils';

// Membuat satu tugas contoh untuk dipakai di test.
function makeTask(id: string, title: string, description: string | null): Task {
  return {
    id,
    title,
    description,
    dueDate: null,
    priority: 'medium',
    done: false,
    createdAt: '2026-12-30T00:00:00.000Z',
  };
}

describe('validateTitle', () => {
  test('judul normal dianggap valid', () => {
    // Arrange
    const title = 'Belajar React';
    // Act
    const result = validateTitle(title);
    // Assert
    expect(result).toBe('');
  });

  test('judul yang hanya berisi spasi ditolak', () => {
    // Arrange
    const title = '   ';
    // Act
    const result = validateTitle(title);
    // Assert
    expect(result).toBe('Judul tidak boleh kosong');
  });

  test('judul tepat 200 karakter masih valid', () => {
    // Arrange
    const title = 'a'.repeat(200);
    // Act
    const result = validateTitle(title);
    // Assert
    expect(result).toBe('');
  });

  test('judul 201 karakter ditolak', () => {
    // Arrange
    const title = 'a'.repeat(201);
    // Act
    const result = validateTitle(title);
    // Assert
    expect(result).toBe('Judul maksimal 200 karakter');
  });
});

describe('filterTasks', () => {
  const tasks = [
    makeTask('1', 'Belajar React', 'Baca dokumentasi'),
    makeTask('2', 'Beli buku', null),
    makeTask('3', 'Rapat kelompok', 'Bahas proyek React'),
  ];

  test('menemukan kata kunci di judul dan deskripsi', () => {
    // Arrange
    const keyword = 'React';
    // Act
    const result = filterTasks(tasks, keyword);
    // Assert
    expect(result.map((task) => task.id)).toEqual(['1', '3']);
  });

  test('tidak membedakan huruf besar dan kecil', () => {
    // Arrange
    const keyword = '  BUKU ';
    // Act
    const result = filterTasks(tasks, keyword);
    // Assert
    expect(result.map((task) => task.id)).toEqual(['2']);
  });

  test('kata kunci kosong mengembalikan semua tugas', () => {
    // Arrange
    const keyword = '   ';
    // Act
    const result = filterTasks(tasks, keyword);
    // Assert
    expect(result).toHaveLength(3);
  });

  test('mengembalikan array kosong jika tidak ada yang cocok', () => {
    // Arrange
    const keyword = 'liburan';
    // Act
    const result = filterTasks(tasks, keyword);
    // Assert
    expect(result).toEqual([]);
  });
});

describe('formatDate', () => {
  test('mengubah tanggal ISO ke format Indonesia', () => {
    // Arrange
    const value = '2027-01-15T00:00:00.000Z';
    // Act
    const result = formatDate(value);
    // Assert
    expect(result).toBe('15 Januari 2027');
  });

  test('mengembalikan "-" jika tanggal null', () => {
    // Arrange
    const value = null;
    // Act
    const result = formatDate(value);
    // Assert
    expect(result).toBe('-');
  });

  test('mengembalikan "-" jika tanggal tidak valid', () => {
    // Arrange
    const value = 'bukan tanggal';
    // Act
    const result = formatDate(value);
    // Assert
    expect(result).toBe('-');
  });
});
