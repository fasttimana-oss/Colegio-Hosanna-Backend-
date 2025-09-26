import { Module } from '@nestjs/common';
import { DetallenotaService } from './detallenota.service';
import { DetallenotaController } from './detallenota.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Nota } from 'src/nota/entities/nota.entity';
import { Detallenota } from './entities/detallenota.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([ Nota,Detallenota

    ])
  ],
  controllers: [DetallenotaController],
  providers: [DetallenotaService],
  exports: [DetallenotaService]
})
export class DetallenotaModule {}
