import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePagoDto } from './dto/create-pago.dto';
import { UpdatePagoDto } from './dto/update-pago.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Pago } from './entities/pago.entity';
import { Repository } from 'typeorm';
import { Alumno } from 'src/alumno/entities/alumno.entity';

@Injectable()
export class PagoService {

  constructor(
    @InjectRepository(Pago)
    private readonly pagorepository: Repository<Pago>,

    @InjectRepository(Alumno)
    private readonly alumnorepository: Repository<Alumno>
  ){

  }
  async createPago(createPagoDto: CreatePagoDto): Promise<Pago> {
    const { fecha_pago, monto, descripcion, estado, alumno_id } = createPagoDto;

    const alumno = await this.alumnorepository.findOne({ where: { id: alumno_id } });
    if (!alumno) throw new NotFoundException("Alumno no encontrado");

    const newPago = this.pagorepository.create({
      fecha_pago,
      monto,
      descripcion,
      estado,
      alumno, // relación directa
    });

    return await this.pagorepository.save(newPago);}

  async listaPagos(): Promise<Pago[]> {
    return await this.pagorepository.find({
      relations: ['alumno'], // trae el alumno relacionado
    });
  }

  // ✅ Buscar un pago por ID
  async buscarPago(id: number): Promise<Pago> {
    const pago = await this.pagorepository.findOne({
      where: { id },
      relations: ['alumno'],
    });

    if (!pago) throw new NotFoundException("Pago no encontrado");
    return pago;
  }

  // ✅ Actualizar un pago
  async updatePago(id: number, updatePagoDto: UpdatePagoDto): Promise<Pago> {
    const pago = await this.pagorepository.findOne({ where: { id } });
    if (!pago) throw new NotFoundException("Pago no encontrado");

    if (updatePagoDto.alumno_id) {
      const alumno = await this.alumnorepository.findOne({ where: { id: updatePagoDto.alumno_id } });
      if (!alumno) throw new NotFoundException("Alumno no encontrado");
      pago.alumno = alumno;
    }

    pago.fecha_pago = updatePagoDto.fecha_pago ?? pago.fecha_pago;
    pago.monto = updatePagoDto.monto ?? pago.monto;
    pago.descripcion = updatePagoDto.descripcion ?? pago.descripcion;
    pago.estado = updatePagoDto.estado ?? pago.estado;

    return this.pagorepository.save(pago);
  }

  // ✅ Eliminar un pago
  async eliminarPago(id: number): Promise<void> {
    const pago = await this.pagorepository.findOne({ where: { id } });
    if (!pago) throw new NotFoundException("Pago no encontrado");

    await this.pagorepository.remove(pago);
  }  
    
}