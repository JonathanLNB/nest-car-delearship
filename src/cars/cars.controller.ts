import { Controller, Get, Param } from '@nestjs/common';

@Controller('cars')
export class CarsController {
  private cars: string[] = ['Suzuki', 'Chevrolet', 'Ford', 'Nissan'];

  @Get()
  getAllCars() {
    return this.cars;
  }

  @Get(':id')
  getCarbyID(@Param('id') id: string) {
    return this.cars[id];
  }
}
