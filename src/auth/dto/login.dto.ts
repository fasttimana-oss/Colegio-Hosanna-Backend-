import { IsNotEmpty, IsString, Length } from "class-validator";

export class LoginDto{
    @IsString()
     @IsNotEmpty({ message: 'El usuario es obligatorio' })
    @Length(4, 20, { message: 'El usuario debe tener entre 4 y 20 caracteres' })
    usuario : string;
    @IsString()
    @IsNotEmpty({ message: 'El usuario es obligatorio' })
    @Length(6, 20, { message: 'El usuario debe tener entre 4 y 20 caracteres' })
    password : string;
}