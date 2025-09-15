import { Component } from '@angular/core';

interface MenuItem {
  name: string;
  price: number;
}

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class MenuComponent {
  menuItems: MenuItem[] = [
    { name: 'Burger', price: 10 },
    { name: 'Pizza', price: 12 },
    { name: 'Salad', price: 8 },
    { name: 'Pasta', price: 11 }
  ];

  cart: MenuItem[] = [];
  total: number = 0;

  addToCart(item: MenuItem) {
    this.cart.push(item);
    this.total += item.price;
  }

  placeOrder() {
    // TODO: Integrate with backend for order placement
    alert('Order placed! Total: $' + this.total);
    this.cart = [];
    this.total = 0;
  }
}
