import { Alumno } from "src/alumno/entities/alumno.entity";
import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity ({name: 'pago'})

export class Pago {
    @PrimaryGeneratedColumn()
    id : number;

    @Column()
    fecha_pago: Date;

    @Column()
    monto:number;

    @Column()
    descripcion:string;

    @Column()
    estado :  String; 

    @ManyToOne(()=>Alumno,(alumno)=>alumno.pagos,{ cascade: true })
    @JoinColumn({name:'alumno_id'})
    alumno : Alumno;

}
