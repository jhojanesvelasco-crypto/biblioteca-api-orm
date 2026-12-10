import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Autor } from './autor.entity';

@Injectable()
export class AutoresService {
  constructor(
    @InjectRepository(Autor)
    private readonly autorRepository: Repository<Autor>,
  ) {}

  crear(datos: Partial<Autor>) {
    const autor = this.autorRepository.create(datos);
    return this.autorRepository.save(autor);
  }

  consultarTodos() {
    return this.autorRepository.find();
  }

  consultarUno(id: number) {
    return this.autorRepository.findOneBy({ id });
  }

  actualizar(id: number, datos: Partial<Autor>) {
    return this.autorRepository.update(id, datos);
  }

  eliminar(id: number) {
    return this.autorRepository.delete(id);
  }
}