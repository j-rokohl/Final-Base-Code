import { Routes } from '@angular/router';
import { itemRoutes } from './items/item.routes';
import { NotFoundPage } from './not-found-page';


export const routes: Routes = [
    {path: '', pathMatch: 'full', redirectTo: 'items'}, 
    ...itemRoutes, 
    {path: '**', component: NotFoundPage },
];
