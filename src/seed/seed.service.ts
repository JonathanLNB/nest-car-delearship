import { Injectable } from '@nestjs/common';
import { BrandsService } from '../brands/brands.service';
import { CARS_SEED, BRAND_SEED } from './data';
import { CarsService } from '../cars/cars.service';

@Injectable()
export class SeedService {
  constructor(
    private readonly brandsService: BrandsService,
    private readonly carService: CarsService,
  ) {}
  populatedDB() {
    this.brandsService.fillBrandsWithSeedData(BRAND_SEED);
    this.carService.fillCarsWithSeedData(CARS_SEED);
    return { success: true };
  }
}
