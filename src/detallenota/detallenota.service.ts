import { Injectable } from '@nestjs/common';
import { CreateDetallenotaDto } from './dto/create-detallenota.dto';
import { UpdateDetallenotaDto } from './dto/update-detallenota.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Detallenota } from './entities/detallenota.entity';
import { Repository } from 'typeorm';
import { Nota } from 'src/nota/entities/nota.entity';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class DetallenotaService {
  constructor(
    @InjectRepository(Detallenota)
    private readonly detallenotarepository: Repository<Detallenota>,
    @InjectRepository(Nota)
    private readonly notarepository: Repository<Nota>
  ){}

  async createDetallenota(createdetallenota:CreateDetallenotaDto){
    const nota = await this.notarepository.findOne({where:{id:createdetallenota.nota_id}});
    if (!nota) throw new NotFoundException("Nota no encontrada");

    const  newdetallenota = this.detallenotarepository.create({
      descripcion: createdetallenota.descripcion,
      calificacion: createdetallenota.calificacion,
       nota: nota


      
    })
    return await this.detallenotarepository.save(newdetallenota)
     
  }

  async listadetallenotas(){
    return  await this.detallenotarepository.find({
      relations:[ 'nota']
    })

  }


  async buscardetallenota(id:number){
     const detallenota= await this.detallenotarepository.findOne({
      where:{id},
    relations:['nota']
     })

      if (!detallenota) throw new NotFoundException("Detallenota no encontrada");
      return detallenota;
    
    }
  
  async updateDetallenota(id:number, updatedetallenota:UpdateDetallenotaDto): Promise<Detallenota>{

     const detallenota = await this.detallenotarepository.findOne({where:{id}});
     Object.assign(detallenota,updatedetallenota);
     return await this.detallenotarepository.save(detallenota);

   }



   async eleminardetallenota(id:number):Promise<void>{
      await this.detallenotarepository.delete(id);
   }


  
   



  }  











