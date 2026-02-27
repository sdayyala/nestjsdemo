import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  root(): string {
    return 'Hello from Node POC!';
  }

  @Get('health')
  health() {
    return { status: 'ok' };
  }
}
