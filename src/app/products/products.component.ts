import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
})
export class ProductsComponent {
  products: Product[] = [
    { id: 1, name: 'PC', price: 10000 },
    { id: 2, name: 'Téléphone', price: 5000 },
    { id: 3, name: 'Tablette', price: 3000 },
  ];

  newName: string = '';
  newPrice: number = 0;

  addProduct() {
    if (!this.newName || this.newPrice <= 0) {
      alert('Veuillez remplir correctement les champs');
      return;
    }

    const newProduct: Product = {
      id: this.products.length + 1,
      name: this.newName,
      price: this.newPrice,
    };

    this.products.push(newProduct);

    this.newName = '';
    this.newPrice = 0;
  }

  deleteProduct(id: number) {
    this.products = this.products.filter((p) => p.id !== id);
  }
}
