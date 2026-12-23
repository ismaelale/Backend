import { PartialType } from '@nestjs/mapped-types';
import { CreateHerramientaDto } from './create-herramienta.dto.js';

export class UpdateHerramientaDto extends PartialType(CreateHerramientaDto) {}
