import { Alumno } from "src/alumno/entities/alumno.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Nivel } from "src/nivel/entities/nivel.entity";
import { Curso } from "src/curso/entities/curso.entity";

@Entity ({name: 'grado'})
export class Grado {


    @PrimaryGeneratedColumn()
    id : number;

    @Column()
    nombre : string;

    @OneToMany(()=> Alumno , (alumno) => alumno.grado)
    alumnos: Alumno[];


    @ManyToOne(()=>Nivel,(nivel)=> nivel.grados)
    @JoinColumn({name: 'nivel_id'})
    nivel : Nivel;

    @OneToMany(()=>Curso,(curso)=>curso.grado)
    cursos:Curso[];
    


    



}
