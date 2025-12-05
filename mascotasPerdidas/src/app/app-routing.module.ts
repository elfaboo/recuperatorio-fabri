import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'splash-screen',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: () => import('./paginas/home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'splash-screen',
    loadChildren: () => import('./paginas/splash-screen/splash-screen.module').then( m => m.SplashScreenPageModule)
  },
  {
    path: 'informe',
    loadChildren: () => import('./paginas/informe/informe.module').then( m => m.InformePageModule)
  },
  {
    path: 'listado',
    loadChildren: () => import('./paginas/listado/listado.module').then( m => m.ListadoPageModule)
  },
  {
    path: 'listado/:id',
    loadChildren: () => import('./paginas/detalle/detalle.module').then( m => m.DetallePageModule)
  },
  {
    path: 'auth',
    loadChildren: () => import('./paginas/auth/auth.module').then( m => m.AuthPageModule)
  },
  {
    path: 'detalle/:id',
    loadChildren: () => import('./paginas/detalle/detalle.module').then(m => m.DetallePageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
