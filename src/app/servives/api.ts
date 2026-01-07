import { Injectable } from '@angular/core'
import { HttpClient, HttpHeaders } from '@angular/common/http'
import { Observable } from 'rxjs'

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl = 'https://todo-server-u323.onrender.com/api'

  constructor(private http: HttpClient) {}

  /* ================= AUTH ================= */

  register(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/register`, data)
  }

  login(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`, data)
  }

  /* ================= TODOS ================= */

  addTodo(title: string): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/todos`,
      { title },
      this.authHeaders()
    )
  }

  getTodayTodos(): Observable<any> {
    return this.http.get(
      `${this.baseUrl}/todos/today`,
      this.authHeaders()
    )
  }

  completeTodo(id: string): Observable<any> {
    return this.http.put(
      `${this.baseUrl}/todos/${id}/complete`,
      {},
      this.authHeaders()
    )
  }

  deleteTodo(id: string): Observable<any> {
    return this.http.delete(
      `${this.baseUrl}/todos/${id}`,
      this.authHeaders()
    )
  }

  /* ================= LOGOUT ================= */

  logout(): void {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    sessionStorage.clear()
  }

  /* ================= PRIVATE ================= */

  private authHeaders() {
    const token = localStorage.getItem('token')

    return {
      headers: new HttpHeaders({
        Authorization: token ? `Bearer ${token}` : ''
      })
    }
  }
}
