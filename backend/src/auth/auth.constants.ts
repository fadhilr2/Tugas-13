import { requireEnv } from '../require-env.js';

export const JWT_SECRET = requireEnv('JWT_SECRET');
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '1d';