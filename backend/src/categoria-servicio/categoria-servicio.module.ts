import { Module } from '@nestjs/common';
import { CategoriaServicioController } from './categoria-servicio.controller';
import { CategoriaServicioService } from './categoria-servicio.service';

@Module({
  controllers: [CategoriaServicioController],
  providers: [CategoriaServicioService]
})
export class CategoriaServicioModule {}
