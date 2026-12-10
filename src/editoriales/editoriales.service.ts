import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Editorial } from './editorial.entity';

@Injectable()
export class EditorialesService {
  constructor(
    @InjectRepository(Editorial)
    private readonly editorialRepository: Repository<Editorial>,
  ) {}

  crear(datos: Partial<Editorial>) {
    const editorial = this.editorialRepository.create(datos);
    return this.editorialRepository.save(editorial);
  }

  consultarTodos() {
    return this.editorialRepository.find();
  }

  consultarUno(id: number) {
    return this.editorialRepository.findOneBy({ id });
  }

  actualizar(id: number, datos: Partial<Editorial>) {
    return this.editorialRepository.update(id, datos);
  }

  eliminar(id: number) {
    return this.editorialRepository.delete(id);
  }
}