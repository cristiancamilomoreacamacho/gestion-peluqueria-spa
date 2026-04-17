import { Module } from '@nestjs/common';
import { EstilistaController } from './estilista.controller';
import { EstilistaService } from './estilista.service';

@Module({
  controllers: [EstilistaController],
  providers: [EstilistaService]
})
export class EstilistaModule {}
