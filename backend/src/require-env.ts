// Membaca environment variable yang wajib ada.
// Jika belum diisi, aplikasi langsung berhenti dengan pesan yang jelas.
export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Environment variable ${name} belum diisi`);
  }
  return value;
}
