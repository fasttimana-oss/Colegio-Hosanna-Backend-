import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";



@Entity({name: 'evento'})
export class Evento {



    @PrimaryGeneratedColumn()
    id : number;
    @Column()
    nombre : string;
    @Column()
    descripcion : string;

    @Column({ type: 'text' })
    imagen : string;

    @Column()
    fecha : Date;


     @Column({ default: false })
  publicado: boolean;










}
