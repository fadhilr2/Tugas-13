import type { Task } from '../api';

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
  if (tasks.length === 0) {
    return <p className="text-center text-gray-500">Belum ada tugas.</p>;
  }

  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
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
                Tenggat: {new Date(task.dueDate).toLocaleDateString('id-ID')}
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
  );
}
