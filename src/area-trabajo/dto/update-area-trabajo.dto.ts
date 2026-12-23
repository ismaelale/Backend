import { PartialType } from '@nestjs/mapped-types';
import { CreateAreaTrabajoDto } from './create-area-trabajo.dto.js';

export class UpdateAreaTrabajoDto extends PartialType(CreateAreaTrabajoDto) {}
