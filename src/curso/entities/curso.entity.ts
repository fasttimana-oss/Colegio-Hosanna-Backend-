import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Grado } from "src/grados/entities/grado.entity";
import { Docente } from "src/docente/entities/docente.entity";
import { Nota } from "src/nota/entities/nota.entity";
@Entity({name: 'curso'})

export class Curso {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre:string;



    @ManyToOne(() => Grado, (grado) => grado.cursos)
    @JoinColumn({name: 'grado_id'})
    grado: Grado;


    @OneToMany(()=>Docente, docente => docente.curso)
     docentes:Docente[];


    @OneToMany(()=>Nota, nota => nota.curso)
     notas:Nota[];

     
}
