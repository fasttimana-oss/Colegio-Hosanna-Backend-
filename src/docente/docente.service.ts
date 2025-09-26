import { Injectable } from '@nestjs/common';
import { CreateDocenteDto } from './dto/create-docente.dto';
import { UpdateDocenteDto } from './dto/update-docente.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Docente } from './entities/docente.entity';
import { In, Repository } from 'typeorm';
import { PersonaService } from 'src/persona/persona.service';
import { CursoService } from 'src/curso/curso.service'; 
import { Curso } from 'src/curso/entities/curso.entity';
import { create } from 'domain';
import { HttpException, HttpStatus } from '@nestjs/common';

@Injectable()
export class DocenteService {

  constructor(
    @InjectRepository(Docente) private  docentereository:Repository<Docente>,
     private  readonly personaService:PersonaService,

    @InjectRepository(Curso)  private  cursorepository:Repository<Curso>,
    private readonly cursoService:CursoService

  ){}

  async createdocente (createDocenteDto:CreateDocenteDto ){
    const persona = await this.personaService.getPersona(createDocenteDto.persona_id);
    if (!persona){
      throw new HttpException ('Persona no encontrada',HttpStatus.NOT_FOUND)

    }

    const docenteExistente= await this.docentereository.findOne({
      where:{
        persona:{id: createDocenteDto.persona_id}
      },
      relations: ['persona' , 'curso']

    });

    if(docenteExistente){
      throw new HttpException('Esta persona ya es docente',HttpStatus.BAD_REQUEST)

    }

    //aqui agregamos curso 
     
   const curso = await this.cursoService.buscarCursoId(createDocenteDto.curso_id);
   if (!curso) {
     throw new HttpException('Curso no encontrado', HttpStatus.NOT_FOUND);
   }


  
    const docente = this.docentereository.create({
      codigodocente: createDocenteDto.codigodocente,
      persona,
      curso
    });

    return this.docentereository.save(docente);


  }


  // Listar todos los docentes


  async  listarDocentes(){
    return this.docentereository.find({
      relations: ['persona', 'curso']
    });
  }

   async buscarDocenteporId(id: number){
    const docente = await this.docentereository.findOne({
      where: { id },
      relations: ['persona' , 'curso']
    });

    if (!docente) {
      throw new HttpException('Docente no encontrado', HttpStatus.NOT_FOUND);
    }

    return docente;
  }






  async updatedocente(id: number, updateDocenteDto: UpdateDocenteDto) {
    const docente = await this.buscarDocenteporId(id);

    if (updateDocenteDto.curso_id) {
      const curso= await this.cursorepository.findOne({where:{id:updateDocenteDto.curso_id}});

    if (!curso){

      throw new  HttpException("curso no encontrado ",HttpStatus.NOT_FOUND)

    }

    docente.curso=curso;
  }
   docente.codigodocente = updateDocenteDto.codigodocente ?? docente.codigodocente;
    return this.docentereository.save(docente);
  }








  async removedocente(id: number) {
    const result = await this.docentereository.delete(id);

    if (result.affected === 0) {
      throw new HttpException('Docente no encontrado', HttpStatus.NOT_FOUND);
    }

    return { message: 'Docente eliminado correctamente' };

  }

}
