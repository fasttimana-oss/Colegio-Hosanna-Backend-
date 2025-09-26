import { PartialType } from '@nestjs/mapped-types';
import { CreateDetallenotaDto } from './create-detallenota.dto';

export class UpdateDetallenotaDto extends PartialType(CreateDetallenotaDto) {}
