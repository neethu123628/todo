import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrls: ['./header.css'], // fixed typo: styleUrls
})
export class Header {

  constructor(private router: Router) {}

  // Check login status
  get isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  // Logout logic
  logout(): void {
    localStorage.removeItem('token');
    this.router.navigateByUrl('');
  }
}
