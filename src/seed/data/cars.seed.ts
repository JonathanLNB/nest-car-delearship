import {Car} from '../../cars/interfaces/car.interface'
import {v4 as uuid} from 'uuid';

export const CARS_SEED: Car[] = [
  { id: uuid(), brand: 'Suzuki', model: 'Swift' },
  { id: uuid(), brand: 'Chevrolet', model: 'Chevy' },
  { id: uuid(), brand: 'Ford', model: 'Bronco' },
  { id: uuid(), brand: 'Nissan', model: 'Versa' },
];
