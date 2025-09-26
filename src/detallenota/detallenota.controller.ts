import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DetallenotaService } from './detallenota.service';
import { CreateDetallenotaDto } from './dto/create-detallenota.dto';
import { UpdateDetallenotaDto } from './dto/update-detallenota.dto';

@Controller('detallenota')
export class DetallenotaController {
  constructor(private readonly detallenotaService: DetallenotaService) {}

  @Post()
  create(@Body() createDetallenotaDto: CreateDetallenotaDto) {
    return this.detallenotaService.createDetallenota(createDetallenotaDto);
  }

  @Get()
  findAll() {
    return this.detallenotaService.listadetallenotas();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.detallenotaService.buscardetallenota(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDetallenotaDto: UpdateDetallenotaDto) {
    return this.detallenotaService.updateDetallenota(+id, updateDetallenotaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.detallenotaService.eleminardetallenota(+id);
  }
}
