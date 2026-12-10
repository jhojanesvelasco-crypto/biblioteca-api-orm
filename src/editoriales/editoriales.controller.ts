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

import { EditorialesService } from './editoriales.service';

@Controller('editoriales')
export class EditorialesController {
  constructor(private readonly editorialesService: EditorialesService) {}

  @Post()
  crear(@Body() datos: any) {
    return this.editorialesService.crear(datos);
  }

  @Get()
  consultarTodos() {
    return this.editorialesService.consultarTodos();
  }

  @Get(':id')
  consultarUno(@Param('id', ParseIntPipe) id: number) {
    return this.editorialesService.consultarUno(id);
  }

  @Put(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: any,
  ) {
    return this.editorialesService.actualizar(id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.editorialesService.eliminar(id);
  }
}