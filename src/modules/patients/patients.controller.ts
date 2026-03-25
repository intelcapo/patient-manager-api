import { Controller, Get, Query, Req, UseGuards } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { GetPatientsFilterDto } from './domain/DTOs/get-patient-filter-dto';
import { AuthGuard } from 'src/common/guards/auth/auth.guard';

@Controller('patients')
@UseGuards(AuthGuard)
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Get()
  async getPatients(
    @Query() filterDto: GetPatientsFilterDto,
    @Req() request: any,
  ) {
    //Ahora podemos ver que usuario hizo la peticion
    console.log(`Authenticated user: ${JSON.stringify(request.user)}`);
    const patients = await this.patientsService.getAll(filterDto);
    return patients;
  }
}
