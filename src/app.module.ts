import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { PatientsModule } from './modules/patients/patients.module';

@Module({
  imports: [PatientsModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
