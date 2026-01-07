import { Component } from '@angular/core'
import { Router, RouterLink } from '@angular/router'
import { FormsModule } from '@angular/forms'
import { ApiService } from '../servives/api'

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginData = {
    email: '',
    password: ''
  }

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  login() {
    if (!this.loginData.email || !this.loginData.password) {
      alert('Please fill all fields')
      return
    }

    this.api.login(this.loginData).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token)
        this.router.navigateByUrl('')
      },
      error: (err) => {
        alert(err.error?.message || 'Login failed')
      }
    })
  }
}
