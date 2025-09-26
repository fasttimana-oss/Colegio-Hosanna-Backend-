import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGradoDto } from './dto/create-grado.dto';
import { UpdateGradoDto } from './dto/update-grado.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Grado } from './entities/grado.entity';
import { Repository } from 'typeorm';
import { Nivel } from 'src/nivel/entities/nivel.entity';

@Injectable()
export class GradosService {
constructor(

  @InjectRepository(Grado)
  private readonly gradorepository: Repository<Grado>,

  @InjectRepository(Nivel)
  private readonly nivelrepsoitory: Repository<Nivel>


){}

 // nuevo grado 
async createGrdo(createGrado:CreateGradoDto): Promise<Grado>{
  const {nombre,nivel_id }= createGrado;

  const nivel= await this.nivelrepsoitory.findOne({where:{id:nivel_id}});
  if (!nivel) throw new NotFoundException("Nivel no encontrado");

  
  const  newGrado = this.gradorepository.create(
    {
      nombre,
      nivel
    }
   )
  return await this.gradorepository.save(newGrado)
}


// lista todo los grados 
async findAll(): Promise<Grado[]>{
  return await this.gradorepository.find({
    relations:['alumnos', 'nivel'],
  })
  }

async BuscarGradoID(id: number): Promise<Grado>{
  
   return await this.gradorepository.findOne({
    where:{id},
    relations:['alumnos','nivel']

   })
   
}


// actualizar grado 
 async updateGrado (id:number,updateGradoDto:UpdateGradoDto): Promise<Grado>{

  const grado= await  this.gradorepository.findOne({where:{id:id}});
  if (!grado) throw new NotFoundException("Grado no encontrado");

  if (updateGradoDto.nivel_id){
    const nivel= await this.nivelrepsoitory.findOne({where:{id:updateGradoDto.nivel_id}})
    if (!nivel) throw  new NotFoundException("nivel  no existe ")
    grado.nivel= nivel;}

   

    grado.nombre=updateGradoDto.nombre ?? grado.nombre;
     
    return this.gradorepository.save(grado);

 }

 // eliminar grado 
  

 
 async removeGrado (id: number) : Promise <void>{
     await this.gradorepository.delete(id);

    
 }

}

