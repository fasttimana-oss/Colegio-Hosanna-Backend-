import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Persona } from "src/persona/entities/persona.entity";
import { Grado } from "src/grados/entities/grado.entity";
import { Pago } from "src/pago/entities/pago.entity";
import { Asistencia } from "src/asistencia/entities/asistencia.entity";
import { Nota } from "src/nota/entities/nota.entity";

@Entity ({name: 'alumno'})



export class Alumno {

    @PrimaryGeneratedColumn()
    id : number;

    @Column({unique: true})
    Codigostudente : number;

    @OneToOne(() => Persona, (persona) => persona.alumno)
    @JoinColumn({name: 'persona_id'})
    persona : Persona;

    @ManyToOne(()=>Grado , (grado ) => grado.alumnos)
    @JoinColumn({name: 'grado_id'})
    grado : Grado;

    @OneToMany(()=>Pago,(pago)=>pago.alumno)
    pagos : Pago[];


    @OneToMany(()=>Asistencia, asistencia => asistencia.alumno)
    asistencias : Asistencia[];
    

    @OneToMany(()=>Nota,notas=> notas.alumno)
    notas : Nota[];



}
