import { NestFactory } from '@nestjs/core';
import { ValidationPipe, BadRequestException } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    exceptionFactory: (errors) => {
      console.log("Validation Errors:", JSON.stringify(errors, null, 2));
      return new BadRequestException(errors);
    },
  }));
  app.enableCors();
  await app.listen(process.env.PORT ?? 5000);
}
bootstrap();
