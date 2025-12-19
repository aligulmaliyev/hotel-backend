import type { INestApplication } from '@nestjs/common';
import type { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

type AppMode = 'PROD' | 'TEST' | 'DEV';

const normalize = (s: string) => s.replace(/\/+$/, '');

// Comma-separated list of allowed origins, e.g. "https://hotel.example.com,https://menu.example.com"
const ALLOWED_ORIGINS = (process.env.CORS_ORIGINS ?? '')
  .split(',')
  .map((o) => normalize(o.trim()))
  .filter(Boolean);

const ALLOWED_CHECK = (origin: string) =>
  ALLOWED_ORIGINS.includes(normalize(origin));

const DEV_CHECK = (origin: string) =>
  /^https?:\/\/(localhost|127\.0\.0\.1)(?::\d+)?$/i.test(normalize(origin));

export function buildCorsOptions(mode: AppMode): CorsOptions {
  const isProdOrTest = mode === 'PROD' || mode === 'TEST';

  const options: CorsOptions = {
    origin(origin, cb) {
      if (!origin) return cb(null, true);

      const ok = isProdOrTest
        ? ALLOWED_CHECK(origin)
        : ALLOWED_CHECK(origin) || DEV_CHECK(origin);

      if (ok) return cb(null, true);
      return cb(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    maxAge: 600,
  };

  return options;
}

export function configureCors(app: INestApplication) {
  const mode = (process.env.MODE ?? 'DEV').toUpperCase() as AppMode;
  console.log('[CORS] MODE =', mode);
  app.enableCors(buildCorsOptions(mode));
}
