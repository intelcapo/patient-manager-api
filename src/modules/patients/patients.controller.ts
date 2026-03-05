import { Controller, Get, Query } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { GetPatientsFilterDto } from './domain/DTOs/get-patient-filter-dto';

@Controller('patients')
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Get()
  getPatients(@Query() filterDto: GetPatientsFilterDto) {
    return this.patientsService.getAll(filterDto);
  }
}
