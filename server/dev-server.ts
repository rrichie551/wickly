// Runs the worker on Node for local testing: `npm run dev:local` (port 8787, mock AI, memory KV).
// Set PROVIDER=gemini and GEMINI_API_KEY in your shell to try a real model locally.
import http from 'node:http';
import worker, { type Env, type KV } from './src/index';

const store = new Map<string, string>();
const kv: KV = { async get(k) { return store.get(k) ?? null; }, async put(k, v) { store.set(k, v); } };
const env: Env = {
  USAGE: kv,
  PROVIDER: (process.env.PROVIDER as Env['PROVIDER']) ?? 'mock',
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  REVENUECAT_SECRET_KEY: process.env.REVENUECAT_SECRET_KEY,
  FREE_SCANS: process.env.FREE_SCANS ?? '1',
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS ?? 'http://localhost:8766,http://localhost:8081',
};
const port = Number(process.env.PORT ?? 8787);

http.createServer(async (req, res) => {
  const chunks: Buffer[] = [];
  for await (const c of req) chunks.push(c as Buffer);
  const body = chunks.length ? Buffer.concat(chunks) : undefined;
  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
  const r = await worker.fetch(new Request(`http://localhost:${port}${req.url}`, { method: req.method, headers, body: req.method === 'GET' || req.method === 'HEAD' ? undefined : body }), env);
  if (req.url?.startsWith('/v1/analyze')) {
    let size = 0;
    try { size = String(JSON.parse(body?.toString() ?? '{}').image ?? '').length; } catch { /* ignore */ }
    console.log(`analyze image=${size}B -> ${r.status}`);
  }
  res.writeHead(r.status, Object.fromEntries(r.headers));
  res.end(Buffer.from(await r.arrayBuffer()));
}).listen(port, () => console.log(`Wickly API on http://localhost:${port} (provider: ${env.PROVIDER})`));
