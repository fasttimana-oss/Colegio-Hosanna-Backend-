import { Column, Entity, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";
import { Grado } from "src/grados/entities/grado.entity";




@Entity ({name: 'nivel'})
export class Nivel {

    @PrimaryGeneratedColumn()
    id : number;

    @Column()
    nombre : string;


    @OneToMany(()=> Grado , (grado) => grado.nivel)
    grados: Grado[];






}
