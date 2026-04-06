import {v4 as uuid} from 'uuid';
import { Brand } from '../../brands/entities/brand.entity';

export const BRAND_SEED: Brand[] = [
  {
    id: uuid(),
    name: 'Toyota',
    createdAt: new Date().getTime(),
  },
  {
    id: uuid(),
    name: 'Suzuki',
    createdAt: new Date().getTime(),
  },
  {
    id: uuid(),
    name: 'Volvo',
    createdAt: new Date().getTime(),
  },
];
