import { Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';
import { LoginComponent } from './auth/login/login';

import { HomeComponent } from './home/home';
import { MenuHubComponent } from './menu2/menu-hub';
import { CartaComponent } from './menu2/carta/carta';
import { BebidasComponent } from './menu2/bebidas/bebidas';
import { EntradasComponent } from './menu2/entradas/entradas';
import { PostresComponent } from './menu2/postres/postres';
import { PromosComponent } from './menu2/promos/promos';
import { CartComponent } from './cart/cart';
import { CheckoutComponent } from './checkout/checkout';
import { ChatbotComponent } from './chatbot/chatbot';
import { PedidosComponent } from './pedidos/pedidos';
import { NuestraHistoriaComponent } from './historia/historia';
import { ContactoComponent } from './contacto/contacto';
import { ReservasComponent } from './reservas/reservas';

export const routes: Routes = [
  { path: 'admin/login', component: LoginComponent },
  { path: 'admin', canMatch: [AuthGuard], loadChildren: () => import('./admin/admin.routes').then(m => m.ADMIN_ROUTES) },

  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'menu', component: MenuHubComponent, children: [
    { path: '', redirectTo: 'carta', pathMatch: 'full' },
    { path: 'carta', component: CartaComponent },
    { path: 'bebidas', component: BebidasComponent },
    { path: 'entradas', component: EntradasComponent },
    { path: 'postres', component: PostresComponent },
    { path: 'promos', component: PromosComponent },
  ]},
  { path: 'pedidos', component: PedidosComponent },
  { path: 'historia', component: NuestraHistoriaComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: 'reservas', component: ReservasComponent },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'chat', component: ChatbotComponent },
  { path: '**', redirectTo: '' }
];
