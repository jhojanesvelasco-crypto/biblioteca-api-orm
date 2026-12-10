import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';

import { Libro } from '../libros/libro.entity';

@Entity('editoriales')
export class Editorial {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  nombre: string;

  @Column({ length: 100, nullable: true })
  pais: string;

  @Column({ length: 20, nullable: true })
  telefono: string;

  @Column({ length: 150, nullable: true })
  correo: string;

  @OneToMany(() => Libro, (libro) => libro.editorial)
  libros: Libro[];

}
