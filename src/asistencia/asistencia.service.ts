import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAsistenciaDto } from './dto/create-asistencia.dto';
import { UpdateAsistenciaDto } from './dto/update-asistencia.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Asistencia } from './entities/asistencia.entity';
import { Repository } from 'typeorm';
import { Alumno } from 'src/alumno/entities/alumno.entity';

@Injectable()
export class AsistenciaService {
  constructor(

    @InjectRepository(Asistencia)
    private readonly asistenciarepositoty: Repository<Asistencia>,

    @InjectRepository(Alumno)
    private readonly alumnorepository: Repository<Alumno>
     
  ){}



  async createAsistencia(createAsistenciadto:CreateAsistenciaDto){
      const alumno = await this.alumnorepository.findOne({where:{id:createAsistenciadto.alumno_id}});
      if (!alumno) throw new NotFoundException("Alumno no encontrado");
      const newAsistencia = this.asistenciarepositoty.create({
        fecha: createAsistenciadto.fecha,
        estado: createAsistenciadto.estado,
        alumno
      });
      return await this.asistenciarepositoty.save(newAsistencia);

  }
  async listaAsistencias(){
    return await this.asistenciarepositoty.find({
      relations: ['alumno']
    })
  }

   async buscarAsistenciaPorId(id: number){
    const asistencia = await this.asistenciarepositoty.findOne({
      where: { id },
      relations: ['alumno']
    });

    if (!asistencia) {
      throw new NotFoundException('Asistencia no encontrado');
    }

    return asistencia;
  }


   async updateAsistencia(id: number, updateAsistenciaDto: UpdateAsistenciaDto) {
    const asistencia = await this.buscarAsistenciaPorId(id);

    if (updateAsistenciaDto.alumno_id) {
      const alumno = await this.alumnorepository.findOne({ where: { id: updateAsistenciaDto.alumno_id } });
      if (!alumno) throw new NotFoundException('Alumno no encontrado');
      asistencia.alumno = alumno;
    }

    asistencia.fecha = updateAsistenciaDto.fecha ?? asistencia.fecha;
    asistencia.estado = updateAsistenciaDto.estado ?? asistencia.estado;

    return this.asistenciarepositoty.save(asistencia);
  }

  async eliminarAsistencia(id: number) {
    const result = await this.asistenciarepositoty.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException('Asistencia no encontrado');
    }

    return { message: 'Asistencia eliminado correctamente' };
  }
}
