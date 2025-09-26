import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NivelService } from './nivel.service';
import { CreateNivelDto } from './dto/create-nivel.dto';
import { UpdateNivelDto } from './dto/update-nivel.dto';

@Controller('nivel')
export class NivelController {
  constructor(private readonly nivelService: NivelService) {}

  @Post()
  create(@Body() createNivelDto: CreateNivelDto) {
    return this.nivelService.createNivel(createNivelDto);
  }

  @Get()
  findAll() {
    return this.nivelService.listNiveles();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.nivelService.buscarNivelId(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNivelDto: UpdateNivelDto) {
    return this.nivelService.updateNivel(+id, updateNivelDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.nivelService.eleminarNivel(+id);
  }
}
