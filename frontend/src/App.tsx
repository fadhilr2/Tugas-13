import { useCallback, useEffect, useState } from 'react';
import { api, ApiError, clearToken, getToken, setToken, type NewTask, type Task } from './api';
import AuthForm from './components/AuthForm';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(() => !!getToken());
  const [email, setEmail] = useState(() => localStorage.getItem('email') ?? '');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState('');

  const logout = useCallback(() => {
    clearToken();
    localStorage.removeItem('email');
    setLoggedIn(false);
    setTasks([]);
  }, []);

  // Token kedaluwarsa/tidak valid -> kembali ke halaman login.
  const handleError = useCallback(
    (err: unknown) => {
      if (err instanceof ApiError && err.status === 401) logout();
      else setError((err as Error).message);
    },
    [logout],
  );

  const loadTasks = useCallback(async () => {
    try {
      setTasks(await api.listTasks());
    } catch (err) {
      handleError(err);
    }
  }, [handleError]);

  useEffect(() => {
    if (loggedIn) loadTasks();
  }, [loggedIn, loadTasks]);

  async function createTask(task: NewTask) {
    const created = await api.createTask(task);
    setTasks((prev) => [created, ...prev]);
  }

  async function toggleTask(task: Task) {
    try {
      const updated = await api.updateTask(task.id, { done: !task.done });
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
    } catch (err) {
      handleError(err);
    }
  }

  async function deleteTask(task: Task) {
    if (!confirm(`Hapus "${task.title}"?`)) return;
    try {
      await api.deleteTask(task.id);
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
    } catch (err) {
      handleError(err);
    }
  }

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <AuthForm
          onAuth={(r) => {
            setToken(r.accessToken);
            localStorage.setItem('email', r.user.email);
            setEmail(r.user.email);
            setLoggedIn(true);
          }}
        />
      </div>
    );
  }

  const done = tasks.filter((t) => t.done).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-2xl items-center justify-between p-4">
          <h1 className="text-xl font-semibold">Task Manager</h1>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-gray-600">{email}</span>
            <button onClick={logout} className="text-blue-600 hover:underline">
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl space-y-6 p-4">
        <TaskForm onSave={createTask} />

        {error && (
          <p className="rounded bg-red-50 p-3 text-sm text-red-700">
            {error}{' '}
            <button onClick={() => setError('')} className="underline">
              tutup
            </button>
          </p>
        )}

        <section className="space-y-3">
          <h2 className="text-lg font-semibold">
            Daftar Tugas{' '}
            <span className="text-sm font-normal text-gray-500">
              ({done}/{tasks.length} selesai)
            </span>
          </h2>
          <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
        </section>
      </main>
    </div>
  );
}
