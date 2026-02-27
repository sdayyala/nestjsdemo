import { Injectable } from '@nestjs/common';

export type Product = {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
};

@Injectable()
export class ProductsService {
  private products: Product[] = [
    { id: 1, name: 'Widget', price: 9.99, inStock: true },
    { id: 2, name: 'Gadget', price: 19.99, inStock: true },
    { id: 3, name: 'Doohickey', price: 4.99, inStock: false },
  ];

  findAll(): Product[] {
    return this.products;
  }
}
