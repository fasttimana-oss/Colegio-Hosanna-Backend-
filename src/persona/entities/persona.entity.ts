import { Entity ,Column,  PrimaryGeneratedColumn, OneToOne} from "typeorm";
import { Admin } from "src/admin/entities/admin.entity";
import { Alumno } from "src/alumno/entities/alumno.entity";
import { Docente } from "src/docente/entities/docente.entity";
@Entity({name: 'persona'})

export class Persona {

    @PrimaryGeneratedColumn()
    id : number;
    @Column()
    nombre : string;
    @Column()    
    apellido : string;
    @Column()
    tipo : string;
    @Column({unique: true})
    dni : string;
    @Column()
    usuario : string;
    @Column()    
    password : string;
    
    @OneToOne(() => Admin, (admin) => admin.persona) // lado inverso
  admin: Admin;

    @OneToOne(() => Alumno, (alumno) => alumno.persona) // lado inverso
  alumno: Alumno;

  @OneToOne(() => Docente, (docente) => docente.persona) // lado inverso
  docente: Docente;
    
}
