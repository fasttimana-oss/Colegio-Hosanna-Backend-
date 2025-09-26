import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EventosModule } from './eventos/eventos.module';
import { PersonaModule } from './persona/persona.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminModule } from './admin/admin.module';
import { AlumnoModule } from './alumno/alumno.module';
import { DocenteModule } from './docente/docente.module';
import { GradosModule } from './grados/grados.module';
import { NivelModule } from './nivel/nivel.module';
import { AuthModule } from './auth/auth.module';
import { CursoModule } from './curso/curso.module';
import { PagoModule } from './pago/pago.module';
import { AsistenciaModule } from './asistencia/asistencia.module';
import { NotaModule } from './nota/nota.module';
import { DetallenotaModule } from './detallenota/detallenota.module';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '1234',
      database: 'hossanaback',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    
    EventosModule, PersonaModule, AdminModule, AlumnoModule, DocenteModule, GradosModule, NivelModule, AuthModule, CursoModule, PagoModule, AsistenciaModule, NotaModule, DetallenotaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
