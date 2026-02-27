import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getSaludo(): string {
    return 'Hola mundo de las APIS';
  }
}