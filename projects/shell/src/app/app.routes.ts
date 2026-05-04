import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { ProductsWrapperComponent } from './products-wrapper/products-wrapper.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  // {
  //   path: 'products',
  //   loadComponent: () =>
  //       loadRemoteModule('products', './Component').then((m) => m.AppComponent),
  // },
  { path: 'products', component: ProductsWrapperComponent },
  { path: 'details', component: HomeComponent }, // rota de teste
  {
    path: '**',
    component: HomeComponent,
  }
];
