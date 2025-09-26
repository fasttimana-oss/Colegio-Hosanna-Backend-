import { forwardRef, Module } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { PersonaModule } from 'src/persona/persona.module';

import { Admin } from './entities/admin.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
@Module({
  imports:[ 
    TypeOrmModule.forFeature([Admin]),
      
    forwardRef(() => PersonaModule),

    ],



  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
