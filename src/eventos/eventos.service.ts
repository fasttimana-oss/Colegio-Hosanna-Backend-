import { Injectable } from '@nestjs/common';
import { CreateEventoDto } from './dto/create-evento.dto';
import { UpdateEventoDto } from './dto/update-evento.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Evento } from './entities/evento.entity';
import { privateDecrypt } from 'crypto';
import { Repository } from 'typeorm';

@Injectable()
export class EventosService {

  constructor(
    @InjectRepository(Evento) private eventorespository : Repository<Evento>){}
   

    async createEvento(createAlumnoDto:CreateEventoDto):Promise<Evento>{
        const newEvento = this.eventorespository.create(createAlumnoDto)
        return await this.eventorespository.save(newEvento)


    }


    async listEventos():Promise<Evento[]>{
       return await this.eventorespository.find()

    }

    async buscarEventoid(id:number):Promise<Evento>{

        return await this.eventorespository.findOne({
          where:{id}
        })

    }

    async updateEvento(id: number, updateEventodto:UpdateEventoDto):Promise<Evento>{
      await this.eventorespository.update(id, updateEventodto)
       return this.buscarEventoid(id)

    }

    async deleteEvento(id: number):Promise<void>{
        await this.eventorespository.delete(id)
    }

    

}
