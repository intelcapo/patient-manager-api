import { Injectable } from '@nestjs/common';
import { MOCK_PATIENTS } from './mocks/patients.mock';
import { GetPatientsFilterDto } from './domain/DTOs/get-patient-filter-dto';
import { PaginatedResults } from 'src/common/interfaces/paginated-results.interface';
import { Patient } from './models';
import { paginate } from 'src/common/utils/pagination.util';
import { InjectRepository } from '@nestjs/typeorm';
import { PatientEntity } from './models/patient.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PatientsService {
  /**
   *
   */
  constructor(
    @InjectRepository(PatientEntity)
    private readonly patientRepository: Repository<PatientEntity>,
  ) {}
  async getOne() {
    const patients = await this.patientRepository.find();

    console.log(patients);
    return patients;
  }

  async getAll(
    filterDto: GetPatientsFilterDto,
  ): Promise<PaginatedResults<PatientEntity>> {
    let { page, limit } = filterDto;
    page = page || 1;
    limit = limit || 10;

    console.log(this.patientRepository);

    const patientEntities = await this.patientRepository.find();
    console.log(patientEntities);
    return paginate<PatientEntity>(patientEntities, page, limit);
  }
}
