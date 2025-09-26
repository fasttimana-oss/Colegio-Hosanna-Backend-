import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Persona } from "src/persona/entities/persona.entity";
import { Curso } from "src/curso/entities/curso.entity";

@Entity ({name: 'docente'})

export class Docente {

    @PrimaryGeneratedColumn()
    id : number;
    @Column({unique: true})
    codigodocente : number;

    @OneToOne(() => Persona, (persona) => persona.docente)
    @JoinColumn({name: 'persona_id'})
    persona : Persona;

    @ManyToOne(()=>Curso, curso => curso.docentes)
    @JoinColumn({name:'curso_id'})
     curso:Curso;


}
