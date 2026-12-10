import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { Libro } from '../libros/libro.entity';

@Entity('prestamos')
export class Prestamo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  nombre_usuario: string;

  @Column({ type: 'date' })
  fecha_prestamo: Date;

  @Column({ type: 'date', nullable: true })
  fecha_devolucion: Date;

  @Column({ length: 30 })
  estado: string;

  @ManyToOne(() => Libro, (libro) => libro.prestamos)
  @JoinColumn({ name: 'libro_id' })
  libro: Libro;

}
