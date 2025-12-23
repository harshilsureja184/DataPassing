import { Routes } from '@angular/router';
import { Parent1 } from './parent1/parent1';
import { Signals } from './signals/signals';

export const routes: Routes = [
    //{path : '' , component:Signals},
    {path : '' , component:Parent1},
    {path: 'parent' , component : Parent1}
];
