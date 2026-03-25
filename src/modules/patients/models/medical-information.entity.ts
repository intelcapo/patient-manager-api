import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { PatientEntity } from './patient.entity';

@Entity('medical_information')
export class MedicalInformationEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'boolean', default: false })
  hasEPSAffiliation: boolean;

  @Column({ type: 'varchar', length: 100, nullable: true })
  EPSName: string;

  @Column({ type: 'boolean', default: false })
  hasPathologies: boolean;

  @Column({ type: 'simple-array', nullable: true })
  pathologies: string[];

  @OneToOne(() => PatientEntity, (patient) => patient.medicalInformation)
  patient: PatientEntity;
}
