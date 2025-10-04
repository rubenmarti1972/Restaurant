import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-promos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './promos.html',
  styleUrl: './promos.css'
})
export class PromosComponent {
  constructor(public cart: CartService) {}
  items = [
  {
    "id": "combo-cachapa-bebida",
    "name": "Combo cachapa + bebida",
    "price": 8.5,
    "desc": "Cachapa clásica + gaseosa.",
    "image": "https://images.unsplash.com/photo-1544025163-7c573b6a996a?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "combo-arepa-cerveza",
    "name": "Combo arepa + cerveza",
    "price": 9.0,
    "desc": "Arepa a elección + cerveza.",
    "image": "https://images.unsplash.com/photo-1580552111121-70d98cbac0d2?q=80&w=1200&auto=format&fit=crop"
  }
] as any[];
  add(i: any) { this.cart.add({ id: i.id, name: i.name, price: i.price, image: i.image, description: i.desc, category: 'Promos' }); }
}
