import { Module } from '@nestjs/common';
import { AlumnoService } from './alumno.service';
import { AlumnoController } from './alumno.controller';
import { PersonaModule } from 'src/persona/persona.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Alumno } from './entities/alumno.entity';
import { forwardRef } from '@nestjs/common';
import { Grado } from 'src/grados/entities/grado.entity';
import { GradosModule } from 'src/grados/grados.module';

@Module({

  imports: [
    TypeOrmModule.forFeature([Alumno, Grado]),
    forwardRef(() => PersonaModule),
    forwardRef(() => GradosModule),
  ],
  controllers: [AlumnoController],
  providers: [AlumnoService],
})
export class AlumnoModule {}
