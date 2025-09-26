import { IsDate, IsDateString, IsString } from 'class-validator';

export class CreateEventoDto {

@IsString()
    nombre: string;

@IsString()
    descripcion: string;


@IsString()
    imagen: string;


@IsDateString()
    fecha: Date;

}
