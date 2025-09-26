import { IsInt, IsNotEmpty } from "class-validator";

export class CreateAlumnoDto {

  @IsNotEmpty({message:'El codigo de estudiante es obligatorio'})
  @IsInt({message:'El codigo de estudiante debe ser un numero entero'})
    Codigostudente : number;

  @IsNotEmpty({message:'El codigo de la persona es obligatorio'})
   persona_id : number; 

  @IsNotEmpty({message:'El codigo del grado es obligatorio'})
  
   grado_id : number;
   
   


}
