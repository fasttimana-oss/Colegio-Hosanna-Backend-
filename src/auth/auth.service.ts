import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { PersonaService } from 'src/persona/persona.service';
import { error } from 'console';
import { JwtService } from '@nestjs/jwt';
import * as bcryptjs from 'bcryptjs';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {


  constructor(
    private readonly personaService:PersonaService,
    private  readonly jwjwt : JwtService,

  ){}


  async registrar({nombre,apellido,tipo,dni,usuario,password}:RegisterDto){
     const persona = await  this.personaService.findoneUsuario(usuario)
     if (persona){

      throw new BadRequestException("El usuario ya existe")

     }

      return await this.personaService.createPersona({nombre,apellido,tipo,dni,usuario,
        
        
        password:await bcryptjs.hash(password,10)})
  }

   async login({usuario, password }:LoginDto

   ){
    const  persona= await this.personaService.findoneUsuario(usuario)
    if (!persona){
      throw new UnauthorizedException("  usuario incorrecto")
    }
    const isPasswordvalid = await bcryptjs.compare(password,persona.password)
    if (!isPasswordvalid){
      throw new UnauthorizedException(" password incorrecto")
    }

    const payload={  sub: persona.id,        // id de la persona
      usuario: persona.usuario,
      tipo: persona.tipo}

    const token=  await this.jwjwt.signAsync(payload)


    return {
      token,
      usuario: persona.usuario,
      tipo: persona.tipo

    }
   }
}
 



