import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

export async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}

export function handleBootstrapError(error: unknown) {
  console.error('Failed to start API Gateway:', error);
  process.exitCode = 1;
}

export function bootstrapIfMain(
  mainModule: object | undefined,
  currentModule: object,
) {
  if (mainModule === currentModule) {
    return bootstrap().catch(handleBootstrapError);
  }

  return undefined;
}

void bootstrapIfMain(require.main, module);