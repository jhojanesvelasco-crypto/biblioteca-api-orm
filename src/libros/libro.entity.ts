import { Autor } from "../autores/autor.entity";
import { Editorial } from "../editoriales/editorial.entity";
import { Categoria } from "../categorias/categoria.entity";
import { Prestamo } from "../prestamos/prestamo.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('libros')
export class Libro {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 200 })
    titulo: string;

    @Column({ length: 20, unique: true })
    isbn: string;

    @Column({ type: 'year', nullable: true })
    anio_publicacion: number;

    @Column()
    numero_ejemplares: number;

    @ManyToOne(() => Autor, (autor) => autor.libros)
    @JoinColumn({ name: 'autor_id' })
    autor: Autor;

    @ManyToOne(() =>Editorial, (editorial) => editorial.libros)
    @JoinColumn({ name: 'editorial_id' })
    editorial: Editorial;

    @ManyToOne(() => Categoria, (categoria) => categoria.libros)
    @JoinColumn({ name: 'categoria_id' })
    categoria: Categoria;

    @OneToMany(() => Prestamo, (prestamo) => prestamo.libro)
    prestamos: Prestamo[];
}