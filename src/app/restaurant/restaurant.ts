import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../services/cart.service';

type Tab = 'a_la_carta' | 'menu' | 'vinos' | 'bebidas' | 'info';

interface Category { id: string; name: string; }
interface Dish {
  id: string;
  name: string;
  price: number;
  categoryId: string;
  image: string;
  description: string;
}

@Component({
  selector: 'app-restaurant',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './restaurant.html',
  styleUrl: './restaurant.css'
})
export class RestaurantComponent {
  constructor(public cart: CartService) {}

  tabs: { id: Tab; label: string }[] = [
    { id: 'a_la_carta', label: 'A la carta' },
    { id: 'menu',       label: 'Menú' },
    { id: 'vinos',      label: 'Vinos' },
    { id: 'bebidas',    label: 'Bebidas' },
    { id: 'info',       label: 'Info' },
  ];
  activeTab = signal<Tab>('a_la_carta');

  categories: Category[] = [
    { id: 'plato_dia', name: 'Plato del día' },
    { id: 'entradas',  name: 'Entradas' },
    { id: 'vegetar',   name: 'Vegetariano' },
    { id: 'principal', name: 'Plato principal' },
    { id: 'peces',     name: 'Peces' },
    { id: 'pasta',     name: 'Pasta' },
    { id: 'postres',   name: 'Postres' },
  ];
  selectedCategory = signal<string>('entradas');

  dishes = [
    { id: 'd1', name: 'La mitad salmón ahumado', price: 18.0, categoryId: 'entradas',
      image: 'https://picsum.photos/seed/salmon/800/600',
      description: 'Salmón ahumado mi, nori y salsa de clorofila.' },
    { id: 'd2', name: 'Carpaccio Bar', price: 16.5, categoryId: 'entradas',
      image: 'https://picsum.photos/seed/carpaccio/800/600',
      description: 'Finas láminas de res con rúcula y parmesano.' },
    { id: 'd3', name: 'Foie gras', price: 18.5, categoryId: 'entradas',
      image: 'https://picsum.photos/seed/foie/800/600',
      description: 'Terrina de foie gras con tostadas y compota.' },
    { id: 'd4', name: 'Salmón tartare', price: 17.5, categoryId: 'entradas',
      image: 'https://picsum.photos/seed/tartare/800/600',
      description: 'Dados de salmón fresco con aderezo cítrico.' },
    { id: 'd5', name: 'Gambas fritas', price: 14.5, categoryId: 'entradas',
      image: 'https://picsum.photos/seed/gambas/800/600',
      description: 'Crujientes con alioli suave.' },
    { id: 'd6', name: 'Langosta', price: 16.8, categoryId: 'peces',
      image: 'https://picsum.photos/seed/langosta/800/600',
      description: 'Langosta a la mantequilla de hierbas.' },
  ] as Dish[];

  filtered = computed(() => this.dishes.filter(d => d.categoryId === this.selectedCategory()));

  selected = signal<Dish | null>(null);

  selectCategory(id: string) {
    this.selectedCategory.set(id);
    const first = this.filtered()[0] ?? null;
    this.selected.set(first);
  }

  selectDish(d: Dish) {
    this.selected.set(d);
  }

  addSelected() {
    const d = this.selected();
    if (!d) return;
    this.cart.add({
      id: d.id,
      name: d.name,
      price: d.price,
      image: d.image,
      description: d.description,
      category: this.categories.find(c => c.id === d.categoryId)?.name
    });
  }

  ngOnInit() {
    this.selectCategory(this.selectedCategory());
  }
}
