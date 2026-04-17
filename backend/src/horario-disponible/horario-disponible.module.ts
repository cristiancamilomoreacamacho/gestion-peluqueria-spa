import { Module } from '@nestjs/common';
import { HorarioDisponibleController } from './horario-disponible.controller';
import { HorarioDisponibleService } from './horario-disponible.service';

@Module({
  controllers: [HorarioDisponibleController],
  providers: [HorarioDisponibleService]
})
export class HorarioDisponibleModule {}
