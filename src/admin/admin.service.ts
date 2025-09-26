import { Injectable, NotFoundException } from '@nestjs/common';
import { Admin } from './entities/admin.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Persona } from 'src/persona/entities/persona.entity';
import{PersonaService} from 'src/persona/persona.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import { HttpException, HttpStatus,  } from '@nestjs/common';
import { UpdateAdminDto } from './dto/update-admin.dto';
@Injectable()

export class AdminService {
 constructor(
    @InjectRepository(Admin) private adminRepository: Repository<Admin>,
    private readonly personaService: PersonaService
 ){
 
}
async createAdmin(createAdminDto: CreateAdminDto) {
  // 1. Buscar persona por ID
  const persona = await this.personaService.getPersona(createAdminDto.persona_id);
  if (!persona) {
    throw new HttpException('Persona no encontrada', HttpStatus.NOT_FOUND);
  }

  // 2. Verificar si ya existe un admin para esta persona
  const adminExistente = await this.adminRepository.findOne({
    where: { persona: { id: createAdminDto.persona_id } },
    relations: ['persona'],
  });

  if (adminExistente) {
    throw new HttpException('Esta persona ya es admin', HttpStatus.BAD_REQUEST);
  }

  // 3. Crear el admin
  const admin = this.adminRepository.create({
    apodo: createAdminDto.apodo,
    persona,
  });

  return this.adminRepository.save(admin);
}




  // Listar todos los admins
  async findAll() {
    return this.adminRepository.find({
      relations: ['persona'],
    });
  }

  // Buscar admin por ID
  async findOne(id: number) {
    const admin = await this.adminRepository.findOne({
      where: { id },
      relations: ['persona'],
    });

    if (!admin) {
      throw new HttpException('Admin no encontrado', HttpStatus.NOT_FOUND);
    }

    return admin;
  }

  // Actualizar admin
  async update(id: number, updateAdminDto: UpdateAdminDto) {
    const admin = await this.findOne(id);

    admin.apodo = updateAdminDto.apodo ?? admin.apodo;

    return this.adminRepository.save(admin);
  }

  // Eliminar admin
  async remove(id: number) {
    const result = await this.adminRepository.delete(id);

    if (result.affected === 0) {
      throw new HttpException('Admin no encontrado', HttpStatus.NOT_FOUND);
    }

    return { message: 'Admin eliminado correctamente' };
  }

}





