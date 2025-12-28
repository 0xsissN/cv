import { Routes } from '@angular/router';
import { Oracle } from './features/home/pages/oracle/oracle';

export const routes: Routes = [
  {
    path: '**',
    component: Oracle,
  },
];
