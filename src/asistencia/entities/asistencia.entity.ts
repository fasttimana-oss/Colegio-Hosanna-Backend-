import { Alumno } from "src/alumno/entities/alumno.entity";
import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";



@Entity({name: 'asistencia'})
export class Asistencia {

    @PrimaryGeneratedColumn()
     id : number;

     @Column()
     fecha: Date;

     @Column()
     estado: String;
   
  @ManyToOne(()=>Alumno, alumno => alumno.asistencias,{eager:true})
  @JoinColumn({name:'alumno_id'})
  alumno : Alumno;
  


}
