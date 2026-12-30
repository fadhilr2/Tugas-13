// Server tiruan (mock) untuk audit performa, supaya database asli tidak diisi data uji.
// Jalankan: npm run mock
// Data hanya disimpan di memori dan hilang saat server dimatikan.
import { createServer } from 'node:http';

const PORT = 3000;
const JUMLAH_TUGAS = 500;
const priorities = ['low', 'medium', 'high'];
const titles = ['Kumpulkan laporan', 'Belajar React', 'Rapat kelompok', 'Bayar tagihan', 'Beli buku'];

let tasks = [];
for (let i = 1; i <= JUMLAH_TUGAS; i++) {
  tasks.push({
    id: String(i),
    title: `${titles[i % titles.length]} ${i}`,
    description: `Deskripsi untuk tugas nomor ${i}`,
    dueDate: '2027-01-15T00:00:00.000Z',
    priority: priorities[i % priorities.length],
    done: i % 4 === 0,
    createdAt: '2026-12-30T00:00:00.000Z',
  });
}

function send(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': '*, Authorization, Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE',
  });
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  let text = '';
  for await (const chunk of req) {
    text += chunk;
  }
  return text ? JSON.parse(text) : {};
}

const server = createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 200, {});

  const body = await readBody(req);
  const id = req.url.split('/')[2];

  // Login dan register selalu berhasil.
  if (req.url.startsWith('/auth/')) {
    return send(res, 200, {
      accessToken: 'token-tiruan',
      user: { id: '1', email: body.email },
    });
  }

  if (req.url === '/tasks' && req.method === 'GET') {
    return send(res, 200, tasks);
  }

  if (req.url === '/tasks' && req.method === 'POST') {
    const task = {
      id: String(Date.now()),
      description: null,
      dueDate: null,
      done: false,
      createdAt: new Date().toISOString(),
      ...body,
    };
    tasks.unshift(task);
    return send(res, 201, task);
  }

  const task = tasks.find((t) => t.id === id);
  if (!task) return send(res, 404, { message: 'Tidak ditemukan' });

  if (req.method === 'PATCH') {
    Object.assign(task, body);
    return send(res, 200, task);
  }

  if (req.method === 'DELETE') {
    tasks = tasks.filter((t) => t.id !== id);
    return send(res, 200, task);
  }

  send(res, 404, { message: 'Tidak ditemukan' });
});

server.listen(PORT, () => {
  console.log(`Mock API: http://localhost:${PORT} (${JUMLAH_TUGAS} tugas)`);
});
