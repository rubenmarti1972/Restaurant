import { Routes } from '@angular/router';

import { MenuComponent } from './menu/menu';
import { CartComponent } from './cart/cart';
import { CheckoutComponent } from './checkout/checkout';
import { ChatbotComponent } from './chatbot/chatbot';

export const routes: Routes = [
  { path: '', redirectTo: '/menu', pathMatch: 'full' },
  { path: 'menu', component: MenuComponent },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'chat', component: ChatbotComponent },
];
