import { IsNotEmpty } from "class-validator"

export class CreateGradoDto {
  

     @IsNotEmpty({message:'El nombre del grado es obligatorio'})
     nombre :  string

     @IsNotEmpty({message:'El nivel es obligatorio'})

     nivel_id : number
    
}
