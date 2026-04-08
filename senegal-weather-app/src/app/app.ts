import { Component, signal } from '@angular/core';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { WeatherCardComponent } from './components/weather-card/weather-card.component';
import { WeatherService } from './services/weather.service';
import { WeatherData } from './models/weather.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SearchBarComponent, WeatherCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  weather = signal<WeatherData | null>(null);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private weatherService: WeatherService) {}

  onSearch(city: string): void {
    this.loading.set(true);
    this.error.set(null);

    this.weatherService.getWeather(city).subscribe({
      next: (data) => {
        this.weather.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.message);
        this.loading.set(false);
        this.weather.set(null);
      }
    });
  }
}
