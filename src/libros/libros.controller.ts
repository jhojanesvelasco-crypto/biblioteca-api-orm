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

import { LibrosService } from './libros.service';

@Controller('libros')
export class LibrosController {
  constructor(private readonly librosService: LibrosService) {}

  @Post()
  crear(@Body() datos: any) {
    return this.librosService.crear(datos);
  }

  @Get()
  consultarTodos() {
    return this.librosService.consultarTodos();
  }

  @Get(':id')
  consultarUno(@Param('id', ParseIntPipe) id: number) {
    return this.librosService.consultarUno(id);
  }

  @Put(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: any,
  ) {
    return this.librosService.actualizar(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.librosService.eliminar(id);
  }
}