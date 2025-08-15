import { NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app.module.js';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = Number(process.env.REALTIME_PORT || 3002);
  await app.listen(port);
  console.log(`[realtime] listening on ${port}`);
}
bootstrap();
