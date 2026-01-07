import { Component } from '@angular/core'
import { Router } from '@angular/router'
import { Header } from '../header/header'
import { Footer } from '../footer/footer'

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Header, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {

  constructor(private router: Router) {}

  explore(): void {
    if (this.isLoggedIn) {
      this.router.navigate(['/todo'])
    } else {
      this.router.navigate(['/login'])
    }
  }

  get isLoggedIn(): boolean {
    return !!localStorage.getItem('token')
  }
}
