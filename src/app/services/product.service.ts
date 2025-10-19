import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() { }

  getProducts() {
    return [
      {
        id: 1,
        name: 'Smartphone Gamer',
        description: 'Um smartphone potente para jogos',
        price: 3500,
        launchDate: new Date('2023-01-15'),
        available: true,
        onSale: true,
        discount: 0.15,
        imgUrl: 'https://picsum.photos/id/1/400/300'
      },
      {
        id: 2,
        name: 'Notebook Ultra Fino',
        description: 'Leve e poderoso para o dia a dia',
        price: 5200,
        launchDate: new Date('2023-03-20'),
        available: false,
        onSale: false,
        discount: 0,
        imgUrl: 'https://picsum.photos/id/2/400/300'
      },
      {
        id: 3,
        name: 'Fone de Ouvido Bluetooth',
        description: 'Som de alta qualidade sem fios',
        price: 450,
        launchDate: new Date('2023-05-10'),
        available: true,
        onSale: true,
        discount: 0.10,
        imgUrl: 'https://picsum.photos/id/3/400/300'
      }
    ];
  }
}
