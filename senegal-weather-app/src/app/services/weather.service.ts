import { Injectable } from '@angular/core';  // permet d'injecter le service dans les composants
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { WeatherData } from '../models/weather.model';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = 'f3e46ad6d9ca428e2b565ab3713f2300';
  private url = 'https://api.openweathermap.org/data/2.5/weather';

  constructor(private http: HttpClient) {}

  getWeather(city: string): Observable<WeatherData> {
    const fullUrl = `${this.url}?q=${city}&appid=${this.apiKey}&units=metric&lang=fr`;
    
    return this.http.get<WeatherData>(fullUrl).pipe(
      catchError((error: HttpErrorResponse) => this.handleError(error))
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let message = 'Erreur de connexion';

    if (error.status === 404) {
      message = 'Ville non trouvée';
    } else if (error.status === 401) {
      message = 'Clé API invalide';
    } else if (error.error?.message) {
      message = error.error.message;
    }

    return throwError(() => new Error(message));
  }
}
