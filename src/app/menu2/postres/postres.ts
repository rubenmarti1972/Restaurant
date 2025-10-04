import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-postres',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './postres.html',
  styleUrl: './postres.css'
})
export class PostresComponent {
  constructor(public cart: CartService) {}
  items = [
  {
    "id": "huesillos",
    "name": "Huesillos",
    "price": 3.5,
    "desc": "Duraznos secos en almíbar y mote.",
    "image": "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "torta-choco",
    "name": "Torta de chocolate",
    "price": 3.8,
    "desc": "Porción casera.",
    "image": "https://images.unsplash.com/photo-1601972599720-b0d037ad61ee?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "pie-limon",
    "name": "Pay de limón",
    "price": 3.8,
    "desc": "Base crocante y crema cítrica.",
    "image": "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "conserva-leche-coco",
    "name": "Conserva de leche y coco",
    "price": 3.2,
    "desc": "Dulce tradicional.",
    "image": "https://images.unsplash.com/photo-1625944529785-5da7be9467e3?q=80&w=1200&auto=format&fit=crop"
  }
] as any[];
  add(i: any) { this.cart.add({ id: i.id, name: i.name, price: i.price, image: i.image, description: i.desc, category: 'Postres' }); }
}
