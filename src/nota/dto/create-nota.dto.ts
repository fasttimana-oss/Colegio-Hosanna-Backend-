import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateNotaDto {

    @IsNumber()
    notaFinal: number;

    @IsNotEmpty()
    bimestre : number;

    @IsNotEmpty()
    alumno_id : number;

    @IsNotEmpty()
    curso_id : number;

    

}
