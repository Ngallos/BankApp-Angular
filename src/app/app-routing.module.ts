import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth.guard';
import { CartePage } from './pages/carte/carte.component';
import { ChatComponent } from './pages/chat/chat.component';
import { ContiComponent } from './pages/conti/conti.component';
import { LoginComponent } from './pages/login/login.component';
import { LogoutPage } from './pages/logout-page/logout-page.component';
import { OperationComponent } from './pages/operation/operation.component';
import { OtherComponent } from './pages/other/other.component';
import { ViewAllPage } from './pages/view-all/view-all.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'conti', component: ContiComponent, canActivate: [AuthGuard] },
  { path: 'visualizza', component: ViewAllPage, canActivate: [AuthGuard] },
  { path: 'carte', component: CartePage, canActivate: [AuthGuard] },
  { path: 'operazioni', component: OperationComponent, canActivate: [AuthGuard] },
  { path: 'parlaconnoi', component: ChatComponent, canActivate: [AuthGuard] },
  { path: 'altro', component: OtherComponent, canActivate: [AuthGuard] },
  { path: 'logout', component: LogoutPage },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
