import { requireEnv } from './require-env.js';

describe('requireEnv', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('returns the value when it is set', () => {
    vi.stubEnv('CONTOH', 'isi');
    expect(requireEnv('CONTOH')).toBe('isi');
  });

  it('throws when the value is empty', () => {
    vi.stubEnv('CONTOH', '');
    expect(() => requireEnv('CONTOH')).toThrow('CONTOH belum diisi');
  });
});
