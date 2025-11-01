import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: [
      'http://localhost:3000',
      'https://port-next-gdgoc-goat-fe-mhfzs83t95b8d891.sel3.cloudtype.app/'
    ],
    credentials: true,
  });
  await app.listen(process.env.PORT ?? 5000);
}
bootstrap();
