import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterModelDocument, FiltersModel } from './filters.model';
import { Model } from 'mongoose';

@Injectable()
export class FiltersService {
  constructor(
    @InjectModel(FiltersModel.name)
    private readonly filtersModel: Model<FilterModelDocument>,
  ) {}

  async getFiltersDocument() {
    let filters = await this.filtersModel.findOne();
    if (!filters) {
      filters = await this.filtersModel.create({
        filters: {
          price: [],
          size: [],
          color: [],
        },
      });
    }
    return filters;
  }

  async addPriceIfNotExist(price: number) {
    const filtersDoc = await this.getFiltersDocument();

    if (!filtersDoc.filters.price.includes(price)) {
      filtersDoc.filters.price.push(price);
      filtersDoc.filters.price.sort((a, b) => a - b);
      await filtersDoc.save();
    }
  }

  async addColorIfNotExist(color: string) {
    const filterDoc = await this.getFiltersDocument();

    if (!filterDoc.filters.color.includes(color)) {
      filterDoc.filters.color.push(color);
      filterDoc.filters.color.sort();
      await filterDoc.save();
    }
  }

  async addSizeIdNotExist(size: string) {
    const filterDoc = await this.getFiltersDocument();
    if (!filterDoc.filters.size.includes(size)) {
      filterDoc.filters.size.push(size);
      filterDoc.filters.size.sort((a, b) => {
        return parseInt(a.split('x')[0]) - parseInt(b.split('x')[0]);
      });
      await filterDoc.save();
    }
  }
}
