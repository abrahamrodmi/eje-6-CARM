import { Module } from '@nestjs/common';
import { MateriaController } from './materia.controller';

@Module({
  controllers: [MateriaController]
})
export class MateriaModule {}
