// Semua request ke backend lewat sini. Frontend hanya memegang token JWT pengguna,
// tidak pernah API key AI.
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';
const TOKEN_KEY = 'token';

export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string | null;
  dueDate: string | null;
  priority: Priority;
  done: boolean;
  createdAt: string;
}

export interface NewTask {
  title: string;
  description?: string;
  dueDate?: string;
  priority: Priority;
}

export interface AuthResult {
  accessToken: string;
  user: { id: string; email: string };
}

export interface SuggestedPriority {
  priority: Priority;
  reason: string;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t: string) => localStorage.setItem(TOKEN_KEY, t);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new ApiError('Tidak dapat terhubung ke server', 0);
  }

  const body = await res.json().catch(() => null);
  if (!res.ok) {
    // Pesan error Nest bisa berupa string atau array (dari ValidationPipe).
    const msg = Array.isArray(body?.message) ? body.message.join(', ') : body?.message;
    throw new ApiError(msg || `Request gagal (${res.status})`, res.status);
  }
  return body as T;
}

export const api = {
  login: (email: string, password: string) =>
    request<AuthResult>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (email: string, password: string) =>
    request<AuthResult>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  listTasks: () => request<Task[]>('/tasks'),
  createTask: (task: NewTask) =>
    request<Task>('/tasks', { method: 'POST', body: JSON.stringify(task) }),
  updateTask: (id: string, data: Partial<NewTask> & { done?: boolean }) =>
    request<Task>(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteTask: (id: string) => request<Task>(`/tasks/${id}`, { method: 'DELETE' }),

  suggestPriority: (title: string, description?: string) =>
    request<SuggestedPriority>('/ai/suggest-priority', {
      method: 'POST',
      body: JSON.stringify({ title, ...(description ? { description } : {}) }),
    }),
};
