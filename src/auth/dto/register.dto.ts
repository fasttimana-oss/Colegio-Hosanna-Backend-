import { 
  IsString, 
  IsNotEmpty, 
  Length, 
  IsEnum, 
  Matches 
} from 'class-validator';

import { RolPersona } from 'src/persona/dto/roles.persona';

export class RegisterDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @Length(2, 30, { message: 'El nombre debe tener entre 2 y 30 caracteres' })
  nombre: string;

  @IsString()
  @IsNotEmpty({ message: 'El apellido es obligatorio' })
  @Length(2, 30, { message: 'El apellido debe tener entre 2 y 30 caracteres' })
  apellido: string;

  @IsEnum(RolPersona, { message: 'El tipo debe ser alumno, admin o docente' })
  tipo: RolPersona;

  @IsString()
 
  dni: string;

  @IsString()
  @IsNotEmpty({ message: 'El usuario es obligatorio' })
  @Length(4, 20, { message: 'El usuario debe tener entre 4 y 20 caracteres' })
  usuario: string;

  @IsString()
  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  @Length(6, 20, { message: 'La contraseña debe tener entre 6 y 20 caracteres' })
  // Si quieres mayor seguridad:
  // @Matches(/^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/, {
  //   message: 'La contraseña debe tener al menos una mayúscula, un número y un carácter especial',
  // })
  password: string;
}
