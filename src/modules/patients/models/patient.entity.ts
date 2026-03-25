import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { MedicalInformationEntity } from './medical-information.entity';

@Entity('patients') // El nombre de la tabla en PostgreSQL
export class PatientEntity {
  // --- Identificador Único ---
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // ==========================================
  // CAMPOS HEREDADOS DE 'Person'
  // ==========================================
  @Column({ type: 'varchar', length: 50, nullable: true })
  documentType: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  documentNumber: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 100 })
  lastName: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  gender: string;

  @Column({ type: 'date' })
  birthDate: Date;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  email: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  country: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  city: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  address: string;

  // ==========================================
  // CAMPOS ESPECÍFICOS DE 'Patient'
  // ==========================================
  @Column({ type: 'varchar', nullable: true })
  profileImageURL: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  genderIdentity: string;

  // Si decides calcularla dinámicamente, podemos borrar esta columna
  @Column({ type: 'int', nullable: true })
  currentAge: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  maritalStatus: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  educationLevel: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  job: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  socioEconomicStratum: string;

  @Column({ type: 'boolean', default: false })
  isVictimOfArmedConflict: boolean;

  @Column({ type: 'boolean', default: false })
  isDisplaced: boolean;

  @Column({ type: 'text', nullable: true })
  consultationReason: string;

  @Column({ type: 'date', nullable: true })
  lastSessionDate: Date;

  @Column({ type: 'boolean', default: true })
  status: boolean;

  // ==========================================
  // CAMPOS COMPLEJOS (Guardados como JSONB)
  // ==========================================
  @Column({ type: 'jsonb', nullable: true })
  emergencyContacts: any[]; // Aquí guardaremos el arreglo de tus interfaces Contact

  // ==========================================
  // RELACIONES (La magia de PostgreSQL)
  // ==========================================

  // Relación 1 a 1.
  // cascade: true permite que al guardar un paciente, se guarde su info médica automáticamente
  @OneToOne(
    () => MedicalInformationEntity,
    (medicalInfo) => medicalInfo.patient,
    { cascade: true },
  )
  @JoinColumn() // Esto crea una columna "medicalInformationId" en la tabla patients
  medicalInformation: MedicalInformationEntity;

  @Column({ type: 'jsonb', nullable: true })
  habitsAndLifeStyleInformation: any;

  @Column({ type: 'jsonb', nullable: true })
  documents: any[];

  // ==========================================
  // FECHAS DE AUDITORÍA AUTOMÁTICAS
  // ==========================================
  @CreateDateColumn()
  creationDate: Date;

  @UpdateDateColumn() // TypeORM cambia esta fecha solo cuando actualizas el registro
  modificationDate: Date;
}
