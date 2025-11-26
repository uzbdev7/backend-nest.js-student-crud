import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { AppService } from './app.service';
import type { Student, OptionalStudent } from './types';

@Controller('students')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('all')
  getAll(): Student[] {
    return this.appService.getAll();
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.appService.getOne(+id);
  }

  @Post('create')
  create(@Body() student: Student) {
    return this.appService.create(student);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateStudent: OptionalStudent) {
    return this.appService.update({ id: +id, ...updateStudent });
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.appService.delete(Number(id));
  }
}
