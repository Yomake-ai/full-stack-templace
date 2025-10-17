import { NextRequest, NextResponse } from 'next/server';
import { existsSync } from 'fs';
import { readFile, writeFile } from 'fs/promises';
import path from 'path';
import { requiredEnvKeys } from '@/lib/env';

const ENV_FILES = ['.env.local', '.env'];

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const { values } = await request.json();

    if (!values || typeof values !== 'object') {
      return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
    }

    const allowedKeys = new Set(requiredEnvKeys());
    const sanitizedEntries = Object.entries(values)
      .filter(([key, value]) => allowedKeys.has(key) && typeof value === 'string')
      .map(([key, value]) => [key, value.trim()]) as [string, string][];

    if (!sanitizedEntries.length) {
      return NextResponse.json({ error: 'No known keys provided.' }, { status: 400 });
    }

    const empty = sanitizedEntries.filter(([, value]) => !value);
    if (empty.length) {
      return NextResponse.json({ error: 'All values must be provided.' }, { status: 400 });
    }

    sanitizedEntries.forEach(([key, value]) => {
      process.env[key] = value;
    });

    for (const file of ENV_FILES) {
      const envPath = path.join(process.cwd(), file);
      const existingContent = existsSync(envPath)
        ? await readFile(envPath, 'utf8')
        : '';

      const current = parseEnv(existingContent);

      for (const [key, value] of sanitizedEntries) {
        current[key] = value;
      }

      const output = serializeEnv(current);
      await writeFile(envPath, output, 'utf8');
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message ?? 'Failed to write environment variables.' },
      { status: 500 }
    );
  }
}

function parseEnv(content: string) {
  const result: Record<string, string> = {};
  content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .forEach((line) => {
      const index = line.indexOf('=');
      if (index > -1) {
        const key = line.slice(0, index).trim();
        const value = line.slice(index + 1).trim();
        if (key) {
          result[key] = value;
        }
      }
    });
  return result;
}

function serializeEnv(values: Record<string, string>) {
  const orderedKeys = requiredEnvKeys();
  const seen = new Set<string>();
  const lines: string[] = [];

  orderedKeys.forEach((key) => {
    if (key in values) {
      lines.push(`${key}=${values[key]}`);
      seen.add(key);
    }
  });

  Object.keys(values)
    .sort()
    .forEach((key) => {
      if (seen.has(key)) return;
      lines.push(`${key}=${values[key]}`);
    });

  return lines.join('\n').concat('\n');
}
