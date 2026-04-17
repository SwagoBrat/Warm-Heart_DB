import { Controller, Get } from '@nestjs/common';
import { FiltersService } from './filters.service';
import { ProductService } from 'src/product/product.service';

@Controller('filters')
export class FiltersController {
  constructor(private readonly filterService: FiltersService) {}

  @Get('getAllFilters')
  async getAll() {
    return this.filterService.getFiltersDocument();
  }
}
