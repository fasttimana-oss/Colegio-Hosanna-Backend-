import { IsNotEmpty } from "class-validator";

export class CreateNivelDto {


    @IsNotEmpty({message:'El nombre del nivel es obligatorio'}) 

    nombre:string;
    
}
