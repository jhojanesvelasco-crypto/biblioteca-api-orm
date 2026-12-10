import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from './categoria.entity';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categoria)
    private readonly categoriaRepository: Repository<Categoria>,
  ) {}

  crear(datos: Partial<Categoria>) {
    const categoria = this.categoriaRepository.create(datos);
    return this.categoriaRepository.save(categoria);
  }

  consultarTodos() {
    return this.categoriaRepository.find();
  }

  consultarUno(id: number) {
    return this.categoriaRepository.findOneBy({ id });
  }

  actualizar(id: number, datos: Partial<Categoria>) {
    return this.categoriaRepository.update(id, datos);
  }

  eliminar(id: number) {
    return this.categoriaRepository.delete(id);
  }
}