import { Injectable } from '@nestjs/common';
import { CreateNivelDto } from './dto/create-nivel.dto';
import { UpdateNivelDto } from './dto/update-nivel.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Nivel } from './entities/nivel.entity';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class NivelService {


constructor(
  @InjectRepository(Nivel)
  private readonly nivelrespository : Repository  <Nivel>
  
){} 


// nuevo nivel 

async createNivel(createAlumnoDto:CreateNivelDto ): Promise<Nivel>{
  const  newNivel = this.nivelrespository.create(createAlumnoDto)
   return await this.nivelrespository.save(newNivel)

} 


// lista todo los niveles
async listNiveles(): Promise<Nivel[]>{
  return await this.nivelrespository.find({
    relations:['grados'],
  })
}

// buscar nivel por id
async   buscarNivelId(id: number): Promise<Nivel>{
  
  return await this.nivelrespository.findOne({
    where:{id},
    relations:['grados']

  })
}


// actualizar nivel 

async updateNivel(id: number, updateNivelDto: UpdateNivelDto) {
  const nivel = await this.nivelrespository.findOne({
    where: { id },
    relations: ['grados'], // opcional, solo si necesitas grados aquí
  });

  if (!nivel) {
    throw new NotFoundException(`Nivel con id ${id} no encontrado`);
  }

  // Solo copiamos las propiedades que vienen en el dto
  Object.assign(nivel, updateNivelDto);

  return await this.nivelrespository.save(nivel);
}


async eleminarNivel(id: number): Promise<void>{
    await this.nivelrespository.delete(id);

}


}
