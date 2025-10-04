import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryService, Item } from '../shared/inventory.service';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventory.html',
  styleUrl: './inventory.css'
})
export class InventoryComponent {
  svc = inject(InventoryService);
  draft: Partial<Item> = { unit: 'kg', minStock: 0, stock: 0 };

  edit(i: Item){ this.draft = { ...i }; }
  cancel(){ this.draft = { unit: 'kg', minStock: 0, stock: 0 }; }
  save(){
    if(!this.draft.name || this.draft.cost == null || this.draft.price == null) return;
    this.svc.upsert(this.draft as Item);
    this.cancel();
  }
  del(id: string){ this.svc.remove(id); }
}
