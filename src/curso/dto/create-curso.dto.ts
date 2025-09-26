import { IsNotEmpty } from "class-validator";


export class CreateCursoDto {

    @IsNotEmpty()
    nombre: string;

     @IsNotEmpty()
     grado_id:number



}
