import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateNotaDto } from './dto/create-nota.dto';
import { UpdateNotaDto } from './dto/update-nota.dto';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Nota } from './entities/nota.entity';
import { Alumno } from 'src/alumno/entities/alumno.entity';
import { Curso } from 'src/curso/entities/curso.entity';

@Injectable()
export class NotaService {
 constructor(

  
  @InjectRepository(Nota)
  private readonly notarepository: Repository<Nota>,

  @InjectRepository(Alumno)
  private readonly alumnorepository: Repository<Alumno>,

  @InjectRepository(Curso)
  private readonly cursorepository: Repository<Curso>


 ){}

 async createNota(createnotadto:CreateNotaDto) : Promise<Nota>{
  const  alumno = await this.alumnorepository.findOne({where:{id:createnotadto.alumno_id}});
  if (!alumno) throw new NotFoundException("Alumno no encontrado");
  
  const curso= await this.cursorepository.findOne({where:{id:createnotadto.curso_id}});
  if(!curso) throw new NotFoundException("Curso no encontrado");

  const newnota =  this.notarepository.create({
    notaFinal: createnotadto.notaFinal,
    bimestre: createnotadto.bimestre,
    alumno,
    curso
   
   })
   return await this.notarepository.save(newnota)

 }


 async listNotas():Promise<Nota[]>{
  return await this.notarepository.find({
    relations:['alumno','curso', 'detalles']
 })
 }

 async buscarNotaporId(id:number):Promise<Nota>{
  
   const nota = await this.notarepository.findOne({
    where:{id},
    relations:['alumno','curso', 'detalles']
   })

    if (!nota) throw new NotFoundException("Nota no encontrado");
    return nota;

 }

 async updateNota( id: number , updatenotadto: UpdateNotaDto) : Promise<Nota>{

   const nota =   await this.buscarNotaporId(id);
   Object.assign(nota,updatenotadto);
   return await this.notarepository.save(nota);

 } 


 async eleminarNota(id:number): Promise<void>{
   
      const result = await this.notarepository.delete(id);
  if (result.affected === 0) {
    throw new NotFoundException("Nota no encontrada");}
 }
 


}
