
import { Column, Entity, PrimaryGeneratedColumn, OneToOne, JoinColumn } from "typeorm";
import { Persona } from "src/persona/entities/persona.entity";

@Entity({name: 'admin'})
export class Admin {

    @PrimaryGeneratedColumn()
    id : number;

    @Column()
    apodo : string;

    @OneToOne(() => Persona, (persona) => persona.admin)
    @JoinColumn({name: 'persona_id'})
    persona : Persona;



}
