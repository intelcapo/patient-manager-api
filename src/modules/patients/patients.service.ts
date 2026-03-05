import { Injectable } from '@nestjs/common';
import { MOCK_PATIENTS } from './mocks/patients.mock';
import { GetPatientsFilterDto } from './domain/DTOs/get-patient-filter-dto';

@Injectable()
export class PatientsService {
  getAll(filterDto: GetPatientsFilterDto) {
    let { page, limit } = filterDto;
    page = page || 1;
    limit = limit || 10;
    /**
     * calculamos los indices de inicio y final
     */
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    const data = MOCK_PATIENTS.slice(startIndex, endIndex);

    const totalItems = MOCK_PATIENTS.length;
    const totalPages = Math.ceil(totalItems / limit);

    return {
      data: data,
      meta: {
        totalItems,
        itemsPerPage: limit,
        totalPages,
        currentPage: page,
      },
    };
  }
}
