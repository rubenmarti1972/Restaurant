import { Injectable, computed, signal } from '@angular/core';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  image?: string;
  description?: string;
  category?: string;
}

export interface CartLine {
  item: MenuItem;
  qty: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private _lines = signal<CartLine[]>([]);

  readonly lines = computed(() => this._lines());
  readonly count = computed(() => this._lines().reduce((n, l) => n + l.qty, 0));
  readonly subtotal = computed(() => this._lines().reduce((s, l) => s + l.qty * l.item.price, 0));
  readonly taxes = computed(() => +(this.subtotal() * 0.1).toFixed(2));
  readonly total = computed(() => this.subtotal() + this.taxes());

  add(item: MenuItem, qty = 1) {
    const lines = [...this._lines()];
    const i = lines.findIndex(l => l.item.id === item.id);
    if (i >= 0) lines[i] = { ...lines[i], qty: lines[i].qty + qty };
    else lines.push({ item, qty });
    this._lines.set(lines);
  }

  dec(itemId: string) {
    const lines = this._lines()
      .map(l => l.item.id === itemId ? { ...l, qty: l.qty - 1 } : l)
      .filter(l => l.qty > 0);
    this._lines.set(lines);
  }

  remove(itemId: string) {
    this._lines.set(this._lines().filter(l => l.item.id !== itemId));
  }

  clear() {
    this._lines.set([]);
  }
}
