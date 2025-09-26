import { HttpException, HttpStatus, Injectable ,NotFoundException} from '@nestjs/common';
import { CreateAlumnoDto } from './dto/create-alumno.dto';
import { UpdateAlumnoDto } from './dto/update-alumno.dto';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Alumno } from './entities/alumno.entity';
import { PersonaService } from 'src/persona/persona.service';
import { Grado } from 'src/grados/entities/grado.entity';
import { GradosService } from 'src/grados/grados.service';
import { Persona } from 'src/persona/entities/persona.entity';
import { noop } from 'rxjs';
import { UpdateAdminDto } from 'src/admin/dto/update-admin.dto';
@Injectable()
export class AlumnoService {
 

  constructor(
     @InjectRepository(Alumno) private Alumnorepository: Repository<Alumno>,
     private readonly personaService: PersonaService,
    

     @InjectRepository(Grado)  private  Gradorepository: Repository<Grado>,
     private readonly gradoService: GradosService
    
    )
  
  {}
async create(createAlumnoDto: CreateAlumnoDto): Promise<Alumno> {
  const { persona_id, grado_id, Codigostudente } = createAlumnoDto;

  // Verificar que la persona exista
  const persona = await this.personaService.getPersona(createAlumnoDto.persona_id);
   if (!persona){
      throw new HttpException ('Persona no encontrada',HttpStatus.NOT_FOUND)

   }

  // Verificar que el grado exista
  const grado = await this.Gradorepository.findOneBy({ id: grado_id });
  if (!grado) throw new NotFoundException('Grado no encontrado');

  // Crear alumno
  const alumno = this.Alumnorepository.create({
    Codigostudente,
    persona,
    grado,
  });

  return this.Alumnorepository.save(alumno);
}
    
   // listar todos los alumnos

   async  findAll(): Promise<Alumno[]>{

     return  await this.Alumnorepository.find({
      relations: ['persona', 'grado']

     })
   }

   //Buscar Alumno por ID 
   async findOne(id: number):Promise<Alumno> {
     const alumno = await this.Alumnorepository.findOne({
       where: { id },
       relations: ['persona' , 'grado'],
     });
  
     if (!alumno) {
       throw new HttpException('Alumno no encontrado', HttpStatus.NOT_FOUND);
     }
  
     return alumno;
   }


   //actualizar alumno
   async update ( id : number,updateAlumnoDto : UpdateAlumnoDto): Promise<Alumno>{
      const alumno = await this.findOne(id);


      if (updateAlumnoDto.grado_id){
        const grado= await this.Gradorepository.findOne({where:{id : updateAlumnoDto.grado_id}});
         if (!grado) throw new NotFoundException('Grado no encontrado');
         alumno.grado= grado;
       }

     if (updateAlumnoDto.persona_id){
       const  persona= await this.personaService.getPersona(updateAlumnoDto.persona_id);
       if (!persona) throw new NotFoundException('Persona no encontrada');
       alumno.persona= persona;

     }

     Object.assign(alumno,updateAlumnoDto);
     return await this.Alumnorepository.save(alumno);




   }

    // elimar Alumno 

   async remove (id : number): Promise<void>{
           const alumno = await this.findOne(id);
           await this.Alumnorepository.remove(alumno);
           
     }





}
