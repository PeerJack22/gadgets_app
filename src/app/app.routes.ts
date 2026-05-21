import { Routes } from '@angular/router';

export const routes: Routes = [
  // redirige por defecto a la lista nueva
  { path: '', redirectTo: 'gadgets', pathMatch: 'full' },

  // rutas principales para gadgets
  {
    path: 'gadgets',
    loadComponent: () =>
      import('./pages/gadgets/gadgets.page').then(m => m.GadgetPage)
  },
  {
    path: 'gadget-form',
    loadComponent: () =>
      import('./pages/gadget-form/gadget-form.page').then(m => m.GadgetFormPage)
  },
  {
    path: 'gadget-form/:id',
    loadComponent: () =>
      import('./pages/gadget-form/gadget-form.page').then(m => m.GadgetFormPage)
  },

  // redirecciones para compatibilidad si quedan enlaces antiguos
  { path: 'videojuegos', redirectTo: 'gadgets', pathMatch: 'full' },
  { path: 'videojuegos-form', redirectTo: 'gadget-form', pathMatch: 'full' },
  { path: 'videojuegos-form/:id', redirectTo: 'gadget-form/:id', pathMatch: 'full' },

  // fallback
  { path: '**', redirectTo: 'gadgets' }
];