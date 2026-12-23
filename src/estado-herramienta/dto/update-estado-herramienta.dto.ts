import { PartialType } from '@nestjs/mapped-types';
import { CreateEstadoHerramientaDto } from './create-estado-herramienta.dto.js';

export class UpdateEstadoHerramientaDto extends PartialType(CreateEstadoHerramientaDto) {}
