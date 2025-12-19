import * as path from 'path';
import * as fs from 'fs';

const mode = (process.env.MODE || process.env.NODE_ENV || 'DEV').toUpperCase();

const envPathMap: Record<string, string> = {
  DEV: path.resolve(process.cwd(), '.env.local'),
  TEST: path.resolve(process.cwd(), 'backend-test/.env'),
  PROD: path.resolve(process.cwd(), 'backend-prod/.env'),
};

export const getEnvFile = () => {
  const pickedPath = envPathMap[mode] || envPathMap.DEV;

  if (!fs.existsSync(pickedPath)) {
    throw new Error(`ENV file not found at:${pickedPath}`);
  }
  return pickedPath;
};
