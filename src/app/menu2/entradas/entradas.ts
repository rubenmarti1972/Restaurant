import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-entradas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './entradas.html',
  styleUrl: './entradas.css'
})
export class EntradasComponent {
  constructor(public cart: CartService) {}
  items = [
  {
    "id": "tostones",
    "name": "Tostones con crema y queso",
    "price": 5.5,
    "desc": "Plátano verde, crema y queso rallado.",
    "image": "https://images.unsplash.com/photo-1544025163-5183bde4c9b6?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "tequenos",
    "name": "Tequeños de queso",
    "price": 6.0,
    "desc": "Bastones de queso con masa crujiente.",
    "image": "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=1200&auto=format&fit=crop",
    "sizes": [
      {
        "name": "6 unid.",
        "price": 6.0
      },
      {
        "name": "12 unid.",
        "price": 11.0
      }
    ]
  },
  {
    "id": "yuca-frita",
    "name": "Yuca frita",
    "price": 4.5,
    "desc": "Con guasacaca.",
    "image": "https://images.unsplash.com/photo-1604908717358-81a3aa24847d?q=80&w=1200&auto=format&fit=crop"
  }
] as any[];
  add(i: any) { this.cart.add({ id: i.id, name: i.name, price: i.price, image: i.image, description: i.desc, category: 'Entradas' }); }
}
