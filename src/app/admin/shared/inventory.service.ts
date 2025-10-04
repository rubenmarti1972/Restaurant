import { Injectable, signal } from '@angular/core';

export type Item = {
  id: string;
  name: string;
  category?: string;
  unit: 'kg'|'g'|'unidad'|'l';
  stock: number;
  minStock: number;
  cost: number;
  price: number;
};

@Injectable({ providedIn: 'root' })
export class InventoryService {
  private key = 'dc_inventory';
  items = signal<Item[]>(this.load());

  private load(): Item[] {
    try {
      const raw = localStorage.getItem(this.key);
      if (!raw) return [];
      return JSON.parse(raw) as Item[];
    } catch { return []; }
  }
  private persist(){ localStorage.setItem(this.key, JSON.stringify(this.items())); }

  upsert(d: Item){
    if (!d.id) d.id = crypto.randomUUID();
    const list = this.items().slice();
    const idx = list.findIndex(x => x.id === d.id);
    if (idx >= 0) list[idx] = { ...list[idx], ...d };
    else list.unshift({ ...d, id: (d.id ?? crypto.randomUUID()), name: d.name, unit: (d.unit ?? 'unidad') as Item['unit'], stock: (d.stock ?? 0), minStock: (d.minStock ?? 0), cost: d.cost!, price: d.price! } as Item);
    this.items.set(list);
    this.persist();
  }

  remove(id: string){
    this.items.set(this.items().filter(x => x.id !== id));
    this.persist();
  }
}
