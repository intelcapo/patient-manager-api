import { Module } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { PatientsController } from './patients.controller';
import { AuthModule } from '../auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatientEntity } from './models/patient.entity';
import { MedicalInformationEntity } from './models/medical-information.entity';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([PatientEntity, MedicalInformationEntity]),
  ],
  providers: [PatientsService],
  controllers: [PatientsController],
  exports: [],
})
export class PatientsModule {}
