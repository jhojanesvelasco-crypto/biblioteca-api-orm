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

import { PrestamosService } from './prestamos.service';

@Controller('prestamos')
export class PrestamosController {
  constructor(private readonly prestamosService: PrestamosService) {}

  @Post()
  crear(@Body() datos: any) {
    return this.prestamosService.crear(datos);
  }

  @Get()
  consultarTodos() {
    return this.prestamosService.consultarTodos();
  }

  @Get(':id')
  consultarUno(@Param('id', ParseIntPipe) id: number) {
    return this.prestamosService.consultarUno(id);
  }

  @Put(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: any,
  ) {
    return this.prestamosService.actualizar(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.prestamosService.eliminar(id);
  }
}