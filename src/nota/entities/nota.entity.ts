import { Alumno } from "src/alumno/entities/alumno.entity";
import { Curso } from "src/curso/entities/curso.entity";
import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Detallenota } from "src/detallenota/entities/detallenota.entity";

@Entity({name: 'nota'})

export class Nota {

    @PrimaryGeneratedColumn()
    id : number;

    @Column()
    notaFinal: number;

    @Column()
    bimestre : number;


    @ManyToOne(()=>Alumno,alumno=> alumno.notas)
    @JoinColumn({name:'alumno_id'})
     alumno : Alumno;


    @ManyToOne(()=>Curso,curso=> curso.notas)
    @JoinColumn({name:'curso_id'})
     curso : Curso;


      @OneToMany(() => Detallenota, detallenota => detallenota.nota, { cascade: true })
      detalles: Detallenota[];



}
