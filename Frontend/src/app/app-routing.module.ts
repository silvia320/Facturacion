import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FEATURE_ROUTES } from './features/features.routes.generated';
import { authGuard } from './core/security/auth.guard';
import { ShellComponent } from './layout/shell/shell.component';

const routes: Routes = [
  { path: 'login', loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule) },
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'tipo-identificacion' },
      ...FEATURE_ROUTES
     
    ]
  },
  { path: '**', redirectTo: '' }
];

@NgModule({
  
  imports: [RouterModule.forRoot(routes, { paramsInheritanceStrategy: 'always' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}