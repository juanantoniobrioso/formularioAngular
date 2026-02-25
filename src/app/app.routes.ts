import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { Listado } from './components/listado/listado';
import { FormCrear } from './components/form-crear/form-crear';
import { FormEditar } from './components/form-editar/form-editar';
import { FormEliminar } from './components/form-eliminar/form-eliminar';

export const routes: Routes = [
  { path: '', component: Inicio }, // The empty route goes to the start
  { path: 'listado', component: Listado },
  { path: 'crear', component: FormCrear },
  { path: 'editar/:id', component: FormEditar },
  { path: 'eliminar/:id', component: FormEliminar },
  { path: '**', redirectTo: '', pathMatch: 'full' } // If you write an nonexistent URL you go back to the start page
];
