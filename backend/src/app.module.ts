import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CategoriaServicioModule } from './categoria-servicio/categoria-servicio.module';
import { ServicioModule } from './servicio/servicio.module';
import { EstilistaModule } from './estilista/estilista.module';
import { HorarioDisponibleModule } from './horario-disponible/horario-disponible.module';
import { ClienteModule } from './cliente/cliente.module';
import { CitaModule } from './cita/cita.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    CategoriaServicioModule,
    ServicioModule,
    EstilistaModule,
    HorarioDisponibleModule,
    ClienteModule,
    CitaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}