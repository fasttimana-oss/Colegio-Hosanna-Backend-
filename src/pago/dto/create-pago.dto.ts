import { IsNotEmpty } from "class-validator";

export class CreatePagoDto {

    @IsNotEmpty({message:'La fecha de pago es obligatoria'})
    fecha_pago: Date;

    @IsNotEmpty({message:'El monto es obligatorio'})
    monto:number;


    descripcion:string;


    estado :  String;


    alumno_id : number;
    



}
