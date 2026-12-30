import { useEffect, useMemo, useState } from 'react';
import type { Task } from '../api';
import { filterTasks, formatDate } from '../utils/taskUtils';

const PAGE_SIZE = 20; // jumlah tugas yang ditampilkan setiap kali
const SEARCH_DELAY = 300; // jeda debounce dalam milidetik

const priorityStyle: Record<Task['priority'], string> = {
  low: 'bg-gray-100 text-gray-700',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-700',
};

interface Props {
  tasks: Task[];
  onToggle: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export default function TaskList({ tasks, onToggle, onDelete }: Props) {
  const [searchText, setSearchText] = useState(''); // teks yang sedang diketik
  const [keyword, setKeyword] = useState(''); // kata kunci yang dipakai untuk filter
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Debounce: filter baru dijalankan setelah pengguna berhenti mengetik 300 ms.
  useEffect(() => {
    const timer = setTimeout(() => {
      setKeyword(searchText);
      setVisibleCount(PAGE_SIZE);
    }, SEARCH_DELAY);

    return () => clearTimeout(timer);
  }, [searchText]);

  // useMemo: filter hanya dihitung ulang jika tasks atau keyword berubah.
  const filteredTasks = useMemo(() => filterTasks(tasks, keyword), [tasks, keyword]);

  // Load more: hanya sebagian tugas yang dirender.
  const visibleTasks = filteredTasks.slice(0, visibleCount);

  if (tasks.length === 0) {
    return <p className="text-center text-gray-500">Belum ada tugas.</p>;
  }

  return (
    <div className="space-y-3">
      <input
        type="search"
        aria-label="Cari tugas"
        placeholder="Cari tugas..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="w-full rounded border border-gray-300 bg-white px-3 py-2"
      />

      {filteredTasks.length === 0 && (
        <p className="text-center text-gray-500">Tugas tidak ditemukan.</p>
      )}

      <ul className="space-y-2">
        {visibleTasks.map((task) => (
          <li
            key={task.id}
            className="flex items-start gap-3 rounded-lg border border-gray-200 bg-white p-3 shadow-sm"
          >
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => onToggle(task)}
              className="mt-1 h-4 w-4"
            />
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className={task.done ? 'text-gray-400 line-through' : 'font-medium'}>
                  {task.title}
                </span>
                <span className={`rounded px-2 py-0.5 text-xs ${priorityStyle[task.priority]}`}>
                  {task.priority}
                </span>
              </div>
              {task.description && <p className="text-sm text-gray-600">{task.description}</p>}
              {task.dueDate && (
                <p className="text-xs text-gray-500">
                  Tenggat: {formatDate(task.dueDate)}
                </p>
              )}
            </div>
            <button
              onClick={() => onDelete(task)}
              className="text-sm text-red-600 hover:underline"
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>

      {visibleCount < filteredTasks.length && (
        <button
          onClick={() => setVisibleCount(visibleCount + PAGE_SIZE)}
          className="w-full rounded border border-gray-300 bg-white px-3 py-2 hover:bg-gray-100"
        >
          Muat lebih banyak ({visibleTasks.length} dari {filteredTasks.length})
        </button>
      )}
    </div>
  );
}
