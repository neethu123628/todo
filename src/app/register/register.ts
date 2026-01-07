import { Component } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Router, RouterLink } from '@angular/router'
import { ApiService } from '../servives/api'
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule,RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  user = {
    name: '',
    email: '',
    password: ''
  }

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  register() {
    if (!this.user.name || !this.user.email || !this.user.password) {
      alert('Please fill all fields')
      return
    }

    this.api.register(this.user).subscribe({
      next: () => {
        alert('Registration successful! Please login.')
        this.router.navigate(['/login'])
      },
      error: (err) => {
        alert(err.error?.message || 'Registration failed')
      }
    })
  }
}
