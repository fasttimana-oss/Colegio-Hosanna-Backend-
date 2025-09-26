import { Injectable , HttpException, HttpStatus} from '@nestjs/common';
import { CreatePersonaDto } from './dto/create-persona.dto';
import { UpdatePersonaDto } from './dto/update-persona.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Persona } from './entities/persona.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PersonaService {

 constructor(@InjectRepository(Persona)  private personarepository: Repository<Persona>) { }




 async createPersona(Persona : CreatePersonaDto){
   
  const PersonaFound= await  this.personarepository.findOne({
    where:{
      dni : Persona.dni
    }
  })

  if (PersonaFound){
    return  new HttpException('El DNI ya existe',HttpStatus.CONFLICT)
  }
  
  
  
  
  const newpersona =  this.personarepository.create(Persona)
     return this.personarepository.save(newpersona)
      
 }



 findoneUsuario(usuario : string){
     return this.personarepository.findOneBy({usuario})

 }

 listPersona(){
     return  this.personarepository.find()
 }

async getPersona(id: number) {
  const persona = await this.personarepository.findOne({ where: { id } });
  if (!persona) throw new HttpException('Persona no encontrada', HttpStatus.NOT_FOUND);
  return persona;
}

 async updatePersona(id : number,persona : UpdatePersonaDto){
 const PersonaFound= await this.personarepository.findOne({
    where:{
      id : id

    }

 });
  
 if (!PersonaFound){
   return new HttpException('No se encontro el registro',HttpStatus.NOT_FOUND)
 }

 const updatedPersona = this.personarepository.create(persona);
 return this.personarepository.save(updatedPersona)
 }







async  deletePersona(id : number){
    const  result=  await this.personarepository.delete({id : id});
    if (result.affected === 0){
      return new HttpException('No se encontro el registro',HttpStatus.NOT_FOUND)
    }
    return result
 }


    




 
}
