import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCursoDto } from './dto/create-curso.dto';
import { UpdateCursoDto } from './dto/update-curso.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Curso } from './entities/curso.entity';
import { Repository } from 'typeorm';
import { Grado } from 'src/grados/entities/grado.entity';
import { error } from 'console';

@Injectable()
export class CursoService {

  constructor(
    @InjectRepository(Curso)
    private readonly cursorepository: Repository<Curso>,

    @InjectRepository(Grado)
    private readonly gradorepository:Repository<Grado>
  ){}


  //nuevo grado

  async createCurso(createcurso:CreateCursoDto):Promise<Curso>{
    const{nombre,grado_id}= createcurso;
    const  grado = await this.gradorepository.findOne({where:{id:grado_id}})

    if (!grado) throw new NotFoundException("Grado no encontrado");

    const newCurso = this.cursorepository.create(
      {
        nombre,
        grado
      }
    )

    return await this.cursorepository.save(newCurso)

  }

  
  // lista todos los cursos

  async listarCursos():Promise<Curso[]>{
    return  await this.cursorepository.find({
      relations:['grado']

    })
  }

  async buscarCursoId(id:number):Promise<Curso>{

    return await this.cursorepository.findOne({
      where:{id},
      relations:['grado']
    })

  }


  async updateCurso(id:number , updateCursoDto: UpdateCursoDto):Promise<Curso>{

    const curso= await this.cursorepository.findOne({where:{id:id}});
    if(!curso) throw new NotFoundException("Curso no encontrado");

    if (updateCursoDto.grado_id){
      const grado= await  this.gradorepository.findOne({where:{id:updateCursoDto.grado_id}})
      if (!grado) throw new NotFoundException("grado no encontrado")
       curso.grado= grado;
    }
   
    curso.nombre=updateCursoDto.nombre ?? curso.nombre;
    return this.cursorepository.save(curso);

  }

  async eleminarCurso(id:number):Promise<void>{
    await this.cursorepository.delete(id);
  }




}
