import { IsEmpty, IsInt, IsNotEmpty } from "class-validator";

export class CreateDocenteDto {

 @IsInt({message:'El codigo de docente  debe ser un numero entero'})
 @IsNotEmpty({message:'El codigo de docente  es obligatorio'})
   codigodocente : number;

@IsNotEmpty({message:'El id de la persona   es obligatorio'})
persona_id : number;


curso_id:number;
}
