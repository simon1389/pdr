import { Route } from '@angular/router';
import { SmileyComponent } from './smiley/smiley.component';

export const appRoutes: Route[] = [
    {
        path: 'users',
        loadChildren: () => import('./users/routes'),
    },
    {
        path: '',
        redirectTo: 'users',
        pathMatch: 'full',
    },
    {
        path: 'smiley',
        component: SmileyComponent,
    },
];
