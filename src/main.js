require('reflect-metadata');

const { NestFactory } = require('@nestjs/core');
const { AppModule } = require('./app.module');
const { ValidationPipe } = require('@nestjs/common');
const helmet = require('helmet');
const cors = require('cors');

async function bootstrap() {
  // Create Nest app
  const app = await NestFactory.create(AppModule);

  // Enable CORS
  app.use(cors());

  // Security headers
  app.use(helmet());

  // Global validation (optional but recommended)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,          // strip unknown properties
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Global prefix (optional)
  app.setGlobalPrefix('api');

  const port = process.env.PORT || 3000;

  await app.listen(port);

  console.log(`🚀 Server running on http://localhost:${port}/api`);
}

bootstrap();