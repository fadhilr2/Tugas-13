import { useState, type FormEvent } from 'react';
import { api, type NewTask, type Priority } from '../api';
import { validateTitle } from '../utils/taskUtils';

interface Props {
  onSave: (task: NewTask) => Promise<void>;
}

// Human-in-the-loop: saran AI hanya mengisi field prioritas sebagai DRAF.
// Tidak ada yang tersimpan sampai pengguna sendiri menekan "Simpan Tugas".
export default function TaskForm({ onSave }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const [aiReason, setAiReason] = useState<string | null>(null);
  const [aiError, setAiError] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);

  async function suggest() {
    setAiError('');
    setAiReason(null);
    setAiLoading(true);
    try {
      const result = await api.suggestPriority(title.trim(), description.trim() || undefined);
      setPriority(result.priority);
      setAiReason(result.reason);
    } catch (err) {
      setAiError((err as Error).message);
    } finally {
      setAiLoading(false);
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const titleError = validateTitle(title);
    setSaveError(titleError);
    if (titleError) return;

    setSaving(true);
    try {
      await onSave({
        title: title.trim(),
        description: description.trim() || undefined,
        dueDate: dueDate || undefined,
        priority,
      });
      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('medium');
      setAiReason(null);
    } catch (err) {
      setSaveError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold">Tugas Baru</h2>

      <input
        required
        maxLength={200}
        placeholder="Judul tugas"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded border border-gray-300 px-3 py-2"
      />
      <textarea
        maxLength={1000}
        rows={3}
        placeholder="Deskripsi (opsional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full rounded border border-gray-300 px-3 py-2"
      />

      <div className="flex flex-wrap items-end gap-3">
        <label className="text-sm">
          <span className="mb-1 block text-gray-600">Tenggat</span>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="rounded border border-gray-300 px-3 py-2"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-gray-600">Prioritas</span>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className={`rounded border px-3 py-2 ${aiReason ? 'border-amber-400 bg-amber-50' : 'border-gray-300'}`}
          >
            <option value="low">low</option>
            <option value="medium">medium</option>
            <option value="high">high</option>
          </select>
        </label>
        <button
          type="button"
          onClick={suggest}
          disabled={aiLoading || title.trim().length < 3}
          title={title.trim().length < 3 ? 'Isi judul minimal 3 karakter' : ''}
          className="rounded border border-purple-600 px-3 py-2 text-purple-700 hover:bg-purple-50 disabled:opacity-50"
        >
          {aiLoading ? 'Meminta saran...' : 'Sarankan prioritas (AI)'}
        </button>
      </div>

      {aiReason && (
        <div className="rounded border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
          <p className="font-medium">Draf saran AI: {priority}</p>
          <p>{aiReason}</p>
          <p className="mt-1 text-xs">
            Ini hanya saran. Periksa atau ubah prioritas di atas, lalu tekan "Simpan Tugas" untuk
            menyimpan.
          </p>
        </div>
      )}
      {aiError && <p className="rounded bg-red-50 p-3 text-sm text-red-700">Saran AI gagal: {aiError}</p>}
      {saveError && <p className="text-sm text-red-600">{saveError}</p>}

      <button
        type="submit"
        disabled={saving}
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {saving ? 'Menyimpan...' : 'Simpan Tugas'}
      </button>
    </form>
  );
}
