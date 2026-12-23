import { PartialType } from '@nestjs/mapped-types';
import { CreateCategoriaHerramientaDto } from './create-categoria-herramienta.dto.js';

export class UpdateCategoriaHerramientaDto extends PartialType(CreateCategoriaHerramientaDto) {}
