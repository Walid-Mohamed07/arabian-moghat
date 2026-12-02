// ============================================================================
// ARABIAN MOGHAT (العربية للمغات) — PRISMA 7 CONFIGURATION (prisma.config.ts)
// Loads DATABASE_URL from .env.development (or .env) for Prisma Migrate / Push
// ============================================================================

import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'prisma/config';

// Load .env.development or .env if DATABASE_URL is not already in process.env
function resolveDatabaseUrl(): string {
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  const envFiles = ['.env.local', '.env.development', '.env'];
  for (const file of envFiles) {
    const fullPath = path.join(process.cwd(), file);
    if (fs.existsSync(fullPath)) {
      const content = fs.readFileSync(fullPath, 'utf-8');
      const match = content.match(/^\s*DATABASE_URL\s*=\s*["']?([^"'\r\n]+)["']?/m);
      if (match && match[1]) {
        process.env.DATABASE_URL = match[1].trim();
        return process.env.DATABASE_URL;
      }
    }
  }

  return 'postgresql://postgres:postgres@localhost:5432/arabian_moghat?schema=public';
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'npx tsx prisma/seed.ts',
  },
  datasource: {
    url: resolveDatabaseUrl(),
  },
});
