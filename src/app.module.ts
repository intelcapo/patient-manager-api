import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { PatientsModule } from './modules/patients/patients.module';
import { ConfigModule } from './config/config.module';
import { FirebaseModule } from './modules/auth/firebase/firebase.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { ConfigModule as ConfigModuleNestJS } from '@nestjs/config';
import { MedicalInformationEntity } from './modules/patients/models/medical-information.entity';
import { PatientEntity } from './modules/patients/models/patient.entity';

@Module({
  imports: [
    ConfigModule,
    FirebaseModule,
    TypeOrmModule.forRootAsync({
      imports: [ConfigModuleNestJS],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('database.host'),
        port: configService.get<number>('database.port'),
        username: configService.get<string>('database.username'),
        password: configService.get<string>('database.password'),
        database: configService.get<string>('database.database'),
        entities: [MedicalInformationEntity, PatientEntity],
        autoLoadEntities: false, //Carga las tablas automaticamente
        synchronize: false, //Sincroniza la tabla automaticamente
      }),
    }),
    PatientsModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
