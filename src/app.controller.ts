import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  root(): string {
    return 'Hello from Commerce POC!';
  }

  @Get('health')
  health() {
    return { status: 'ok' };
  }
}
