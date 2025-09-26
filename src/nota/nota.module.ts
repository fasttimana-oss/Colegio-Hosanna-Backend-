import { Module } from '@nestjs/common';
import { NotaService } from './nota.service';
import { NotaController } from './nota.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Nota } from './entities/nota.entity';
import { Alumno } from 'src/alumno/entities/alumno.entity';
import { Curso } from 'src/curso/entities/curso.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([Nota,Alumno,Curso
      
    ])
  ],
  controllers: [NotaController],
  providers: [NotaService],
  exports: [NotaService]
})
export class NotaModule {}
