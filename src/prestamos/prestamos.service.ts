import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Prestamo } from './prestamo.entity';

@Injectable()
export class PrestamosService {
  constructor(
    @InjectRepository(Prestamo)
    private readonly prestamoRepository: Repository<Prestamo>,
  ) {}

  crear(datos: Partial<Prestamo>) {
    const prestamo = this.prestamoRepository.create(datos);
    return this.prestamoRepository.save(prestamo);
  }

  consultarTodos() {
    return this.prestamoRepository.find({
      relations: {
        libro: true,
      },
    });
  }

  consultarUno(id: number) {
    return this.prestamoRepository.findOne({
      where: { id },
      relations: {
        libro: true,
      },
    });
  }

  actualizar(id: number, datos: Partial<Prestamo>) {
    return this.prestamoRepository.update(id, datos);
  }

  eliminar(id: number) {
    return this.prestamoRepository.delete(id);
  }
}