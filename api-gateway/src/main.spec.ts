
import { NestFactory } from '@nestjs/core';
import { bootstrap, handleBootstrapError } from './main';

jest.mock('@nestjs/core', () => ({
  NestFactory: {
    create: jest.fn(),
  },
}));

describe('main.ts', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
    delete process.env.PORT;
    process.exitCode = 0;
  });

  it('should start the application successfully', async () => {
    const listenMock = jest.fn().mockResolvedValue(undefined);

    jest.mocked(NestFactory.create).mockResolvedValue({
      listen: listenMock,
    } as never);

    await bootstrap();

    expect(NestFactory.create).toHaveBeenCalled();
    expect(listenMock).toHaveBeenCalledWith(3000);
  });

  it('should use PORT environment variable when defined', async () => {
    process.env.PORT = '4000';

    const listenMock = jest.fn().mockResolvedValue(undefined);

    jest.mocked(NestFactory.create).mockResolvedValue({
      listen: listenMock,
    } as never);

    await bootstrap();

    expect(listenMock).toHaveBeenCalledWith('4000');
  });

  it('should log the error and set exit code to 1', () => {
    const error = new Error('Bootstrap failed');

    const consoleSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    handleBootstrapError(error);

    expect(consoleSpy).toHaveBeenCalledWith(
      'Failed to start API Gateway:',
      error,
    );

    expect(process.exitCode).toBe(1);
  });
});
