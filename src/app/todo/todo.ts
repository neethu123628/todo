import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { Header } from '../header/header'
import { Footer } from '../footer/footer'
import { ApiService } from '../servives/api'

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule, Header, Footer],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css']
})
export class Todo {
  todos: any[] = []
  newTodo = ''
  loading = false
  errorMessage = ''
  successMessage = ''

  constructor(private api: ApiService) {}

  /* ================= LOAD TODAY TODOS ================= */

  loadTodayTodos(): void {
    this.loading = true
    this.errorMessage = ''
    this.successMessage = ''

    this.api.getTodayTodos().subscribe({
      next: (todos) => {
        this.todos = todos
        this.loading = false
      },
      error: () => {
        this.errorMessage = 'Failed to load today’s todos'
        this.loading = false
      }
    })
  }

  /* ================= ADD TODO ================= */

  addTodo(): void {
    const title = this.newTodo.trim()
    if (!title) {
      this.errorMessage = 'Please enter a todo title'
      return
    }

    this.loading = true
    this.errorMessage = ''
    this.successMessage = ''

    this.api.addTodo(title).subscribe({
      next: (todo) => {
        this.todos.unshift(todo)
        this.newTodo = ''
        this.loading = false
        this.successMessage = 'Todo added successfully'
      },
      error: () => {
        this.errorMessage = 'Failed to add todo'
        this.loading = false
      }
    })
  }

  /* ================= COMPLETE TODO (ANY USER) ================= */

  completeTodo(id: string): void {
    this.api.completeTodo(id).subscribe({
      next: () => {
        this.todos = this.todos.map(todo =>
          todo._id === id ? { ...todo, completed: true } : todo
        )
        this.successMessage = 'Todo marked as completed'
      },
      error: () => {
        this.errorMessage = 'Failed to complete todo'
      }
    })
  }

  /* ================= DELETE TODO (ANY USER) ================= */

  deleteTodo(id: string): void {
    this.api.deleteTodo(id).subscribe({
      next: () => {
        this.todos = this.todos.filter(todo => todo._id !== id)
        this.successMessage = 'Todo deleted successfully'
      },
      error: () => {
        this.errorMessage = 'Failed to delete todo'
      }
    })
  }

  /* ================= CLEAR ON LOGOUT ================= */

  clearTodos(): void {
    this.todos = []
  }
}
