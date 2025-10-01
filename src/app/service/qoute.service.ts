import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { motivation } from '../model/motivation';

@Injectable({
  providedIn: 'root',
})
export class QouteService {
  http = inject(HttpClient);
  apiUrl = 'https://motivational-spark-api.vercel.app/api/quotes';

  getmotivation(): Observable<motivation[]> {
    return this.http.get<motivation[]>(this.apiUrl);
  }
  // submitmotivation(body: motivation): Observable<motivation> {
  //   return this.http.post<motivation>(this.apiUrl, body);
  // }
}
