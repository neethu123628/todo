import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { Login } from './login/login';
import { Register } from './register/register';
import { Todo } from './todo/todo';
import { Pnf } from './pnf/pnf';
import { authGuard } from './guards/auth-guard'; // import your function guard

export const routes: Routes = [
  {path:"",component:HomeComponent,title:"Home"},
  { path: "login", component: Login, title: "Login" },
  { path: "register", component: Register, title: "Register" },
  { path: "todo", component: Todo, title: "Todo", canActivate: [authGuard] }, // protected route
  { path: "**", component: Pnf, title: "Page Not Found" },
];
