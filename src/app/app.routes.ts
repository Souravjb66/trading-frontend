import { RouterModule, Routes } from '@angular/router';
import { Home } from './component/home/home';
import { Trading } from './component/trading/trading';
import { Signup } from './component/signup/signup';
import { Login } from './component/login/login';
import { NgModule } from '@angular/core';


export const routes: Routes = [
  { path: '', component: Home },
  { path: 'trading', component:Trading },
  { path: 'signup',component:Signup},
  { path: 'login',component:Login},
  { path: 'sell',component:Login},
  { path: 'buy',component:Login}
//   { path: 'sendOtp'}
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }