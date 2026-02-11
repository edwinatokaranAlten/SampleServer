require('reflect-metadata');

const { NestFactory } = require('@nestjs/core');
const { AppModule } = require('./app.module');
const { ValidationPipe } = require('@nestjs/common');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

async function bootstrap() {
  // Create Nest app
  const app = await NestFactory.create(AppModule);

  // Enforce JSON bodies and set size limit
  app.use(express.json({ limit: '1mb' }));
  app.use((req, res, next) => {
    if (req.is('application/json')) return next();
    res.status(415).send('Content-Type must be application/json');
  });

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
