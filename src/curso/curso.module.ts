import { Module } from '@nestjs/common';
import { CursoService } from './curso.service';
import { CursoController } from './curso.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Curso } from './entities/curso.entity';
import { Grado } from 'src/grados/entities/grado.entity';
import { Docente } from 'src/docente/entities/docente.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([
      Curso , Grado
    ])
  ],

  controllers: [CursoController],
  providers: [CursoService],

  exports: [CursoService]
})
export class CursoModule {}
