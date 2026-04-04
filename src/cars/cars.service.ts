import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class CarsService {
  private cars = [
    { id: 1, brand: 'Suzuki', model: 'Swift' },
    { id: 2, brand: 'Chevrolet', model: 'Chevy' },
    { id: 3, brand: 'Ford', model: 'Bronco' },
    { id: 4, brand: 'Nissan', model: 'Versa' },
  ];

  findAll() {
    return this.cars;
  }

  findOneById(id: number) {
    const car = this.cars.find((c) => c.id === id);
    if (!car) throw new NotFoundException(`Car with id ${id} not found`);

    return car;
  }
}
