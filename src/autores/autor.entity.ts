import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';

import { Libro } from '../libros/libro.entity';

@Entity('autores')
export class Autor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombres: string;

  @Column({ length: 100 })
  apellidos: string;

  @Column({ length: 100, nullable: true })
  nacionalidad: string;

  @Column({ type: 'date', nullable: true })
  fecha_nacimiento: Date;

  @OneToMany(() => Libro, (libro) => libro.autor)
  libros: Libro[];
  
}
