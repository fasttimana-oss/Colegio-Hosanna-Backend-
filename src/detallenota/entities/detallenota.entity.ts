import { Nota } from "src/nota/entities/nota.entity";
import  { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";



@Entity({name: 'detallenota'})
export class Detallenota {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
     descripcion : string;

    @Column()
    calificacion : number;

  @ManyToOne(() => Nota, nota => nota.detalles)
  @JoinColumn({ name: 'nota_id' })
    nota: Nota;

}
