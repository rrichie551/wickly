// The vision models Wickly can use. Gemini is the default because its free tier is enough to
// launch on; OpenAI is a drop-in alternative. "mock" returns the sample read, for tests and CI.

import { ANALYSIS_SCHEMA } from '../../shared/analysis';
import { SYSTEM_PROMPT, USER_PROMPT } from '../../shared/prompt';
import { SAMPLE_ANALYSIS } from '../../shared/sample';
import type { Env } from './index';

export type ProviderName = 'gemini' | 'openai' | 'mock';

const TIMEOUT_MS = 45_000;

async function post(url: string, headers: Record<string, string>, body: unknown): Promise<unknown> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body), signal: ctrl.signal });
    if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 200)}`);
    return await res.json();
  } finally {
    clearTimeout(t);
  }
}

/** Gemini's responseSchema wants OpenAPI-style upper-case types. */
export function toGeminiSchema(s: unknown): unknown {
  if (Array.isArray(s)) return s.map(toGeminiSchema);
  if (!s || typeof s !== 'object') return s;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(s)) out[k] = k === 'type' && typeof v === 'string' ? v.toUpperCase() : toGeminiSchema(v);
  return out;
}

async function gemini(env: Env, image: string, mime: string): Promise<unknown> {
  if (!env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY missing');
  const model = env.GEMINI_MODEL || 'gemini-2.5-flash';
  const data = (await post(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    { 'x-goog-api-key': env.GEMINI_API_KEY },
    {
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: [{ role: 'user', parts: [{ inline_data: { mime_type: mime, data: image } }, { text: USER_PROMPT }] }],
      generationConfig: { temperature: 0.2, responseMimeType: 'application/json', responseSchema: toGeminiSchema(ANALYSIS_SCHEMA) },
    },
  )) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('') ?? '';
  if (!text) throw new Error('empty gemini answer');
  return text;
}

async function openai(env: Env, image: string, mime: string): Promise<unknown> {
  if (!env.OPENAI_API_KEY) throw new Error('OPENAI_API_KEY missing');
  const data = (await post(
    'https://api.openai.com/v1/chat/completions',
    { authorization: `Bearer ${env.OPENAI_API_KEY}` },
    {
      model: env.OPENAI_MODEL || 'gpt-4.1-mini',
      temperature: 0.2,
      response_format: { type: 'json_schema', json_schema: { name: 'chart_read', schema: ANALYSIS_SCHEMA, strict: false } },
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        {
          role: 'user',
          content: [
            { type: 'text', text: USER_PROMPT },
            { type: 'image_url', image_url: { url: `data:${mime};base64,${image}`, detail: 'high' } },
          ],
        },
      ],
    },
  )) as { choices?: { message?: { content?: string } }[] };
  const text = data.choices?.[0]?.message?.content ?? '';
  if (!text) throw new Error('empty openai answer');
  return text;
}

export async function analyzeWithProvider(env: Env, image: string, mime: string): Promise<unknown> {
  switch (env.PROVIDER ?? 'gemini') {
    case 'mock':
      return SAMPLE_ANALYSIS;
    case 'openai':
      return openai(env, image, mime);
    default:
      return gemini(env, image, mime);
  }
}
