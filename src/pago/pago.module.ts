import { Module } from '@nestjs/common';
import { PagoService } from './pago.service';
import { PagoController } from './pago.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pago } from './entities/pago.entity';
import { Alumno } from 'src/alumno/entities/alumno.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([ Pago,Alumno
      
    ])
  ],
  controllers: [PagoController],
  providers: [PagoService],
  exports: [PagoService]

})
export class PagoModule {}
