import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NotaService } from './nota.service';
import { CreateNotaDto } from './dto/create-nota.dto';
import { UpdateNotaDto } from './dto/update-nota.dto';

@Controller('nota')
export class NotaController {
  constructor(private readonly notaService: NotaService) {}

  @Post()
  create(@Body() createNotaDto: CreateNotaDto) {
    return this.notaService.createNota(createNotaDto);
  }

  @Get()
  findAll() {
    return this.notaService.listNotas();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.notaService.buscarNotaporId(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNotaDto: UpdateNotaDto) {
    return this.notaService.updateNota(+id, updateNotaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.notaService.eleminarNota(+id);
  }
}
