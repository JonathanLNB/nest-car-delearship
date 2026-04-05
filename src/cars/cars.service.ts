import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { Car } from './interfaces/car.interface';
import { CreateCarDto } from './dto/create-car.dto';

@Injectable()
export class CarsService {
  private cars: Car[] = [
    { id: uuid(), brand: 'Suzuki', model: 'Swift' },
    { id: uuid(), brand: 'Chevrolet', model: 'Chevy' },
    { id: uuid(), brand: 'Ford', model: 'Bronco' },
    { id: uuid(), brand: 'Nissan', model: 'Versa' },
  ];

  findAll() {
    return this.cars;
  }

  findOneById(id: string) {
    const car = this.cars.find((c) => c.id === id);
    if (!car) throw new NotFoundException(`Car with id ${id} not found`);

    return car;
  }

  create(createCarDto: CreateCarDto) {
    const car: Car = {
      id: uuid(),
      ...createCarDto,
    }
    this.cars.push(car);
    return car;
  }
}
