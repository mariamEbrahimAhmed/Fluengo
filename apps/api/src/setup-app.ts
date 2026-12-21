import { INestApplication } from '@nestjs/common';

/** Settings shared by the real server (main.ts) and the tests. */
export function setupApp(app: INestApplication): void {
  app.setGlobalPrefix('api');
  // The web app (Next.js) and Expo web during development.
  app.enableCors({ origin: ['http://localhost:3000', 'http://localhost:8081'] });
}
