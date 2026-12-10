import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { AutoresService } from './autores.service';

@Controller('autores')
export class AutoresController {
  constructor(private readonly autoresService: AutoresService) {}

  @Post()
  crear(@Body() datos: any) {
    return this.autoresService.crear(datos);
  }

  @Get()
  consultarTodos() {
    return this.autoresService.consultarTodos();
  }

  @Get(':id')
  consultarUno(@Param('id', ParseIntPipe) id: number) {
    return this.autoresService.consultarUno(id);
  }

  @Put(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: any,
  ) {
    return this.autoresService.actualizar(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.autoresService.eliminar(id);
  }
}