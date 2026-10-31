import { readFileSync } from 'node:fs';
import mysql from 'mysql2/promise';

const requiredEnv = ['DB_HOST', 'DB_PORT', 'DB_USER', 'DB_PASSWORD', 'DB_NAME'];

for (const key of requiredEnv) {
  if (!process.env[key]) {
    throw new Error(`Missing environment variable: ${key}`);
  }
}

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  // Preserve SQL DATE values as calendar strings, independent of server timezone.
  dateStrings: ['DATE'],
  waitForConnections: true,
  connectionLimit: 10,
  connectTimeout: 10000,
  ssl: process.env.DB_SSL === 'true' ? {
    rejectUnauthorized: true,
    verifyIdentity: true,
    ...(process.env.DB_SSL_CA_FILE ? { ca: readFileSync(process.env.DB_SSL_CA_FILE, 'utf8') } : {}),
  } : undefined,
});

