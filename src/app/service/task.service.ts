import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { task } from '../model/task';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private apiUrl = 'http://localhost:3000/tasks';
  http = inject(HttpClient);

  getTasks(): Observable<task[]> {
    return this.http.get<task[]>(this.apiUrl);
  }

  addTask(task: task): Observable<task> {
    return this.http.post<task>(this.apiUrl, task);
  }

  deleteTask(id: number): Observable<void> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<void>(url);
  }
  completeTask(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}`, { completed: true });
  }
}
