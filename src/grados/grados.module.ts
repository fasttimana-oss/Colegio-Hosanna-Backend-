import { forwardRef, Module } from '@nestjs/common';
import { GradosService } from './grados.service';
import { GradosController } from './grados.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Grado } from './entities/grado.entity';
import { Nivel } from 'src/nivel/entities/nivel.entity';
@Module({
  imports: [
   TypeOrmModule.forFeature([ Grado ,Nivel   ])
    
  ],
  controllers: [GradosController],
  providers: [GradosService],
  exports: [GradosService]
})
export class GradosModule {}
