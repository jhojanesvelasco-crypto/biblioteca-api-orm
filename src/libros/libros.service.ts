import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Libro } from './libro.entity';

@Injectable()
export class LibrosService {
  constructor(
    @InjectRepository(Libro)
    private readonly libroRepository: Repository<Libro>,
  ) {}

  crear(datos: Partial<Libro>) {
    const libro = this.libroRepository.create(datos);
    return this.libroRepository.save(libro);
  }

  consultarTodos() {
    return this.libroRepository.find({
        relations: {
            autor: true,
            editorial: true,
            categoria: true,
        },
    });
  }

  consultarUno(id: number) {
    return this.libroRepository.findOne({ 
        where: { id },
        relations: {
            autor: true,
            editorial: true,
            categoria: true,
        },
     });
  }

  actualizar(id: number, datos: Partial<Libro>) {
    return this.libroRepository.update(id, datos);
  }

  eliminar(id: number) {
    return this.libroRepository.delete(id);
  }
}