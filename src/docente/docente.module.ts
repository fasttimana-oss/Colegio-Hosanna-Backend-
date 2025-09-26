import { Module } from '@nestjs/common';
import { DocenteService } from './docente.service';
import { DocenteController } from './docente.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { forwardRef } from '@nestjs/common';
import { PersonaModule } from 'src/persona/persona.module';
import { Docente } from './entities/docente.entity';
import { Curso } from 'src/curso/entities/curso.entity';
import { CursoModule } from 'src/curso/curso.module';
@Module({

  imports: [
    TypeOrmModule.forFeature([Docente,Curso
    ]),
    forwardRef(() => PersonaModule),
    forwardRef(() => CursoModule)
  ],
  controllers: [DocenteController],
  providers: [DocenteService],
})
export class DocenteModule {}
