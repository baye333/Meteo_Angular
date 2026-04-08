import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { WeatherService } from './weather.service';

describe('WeatherService', () => {
  let service: WeatherService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [WeatherService]
    });

    service = TestBed.inject(WeatherService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return weather data for a valid city', () => {
    const mockResponse = {
      name: 'Dakar',
      sys: { country: 'SN' },
      main: { temp: 25, humidity: 60, feels_like: 27, temp_min: 22, temp_max: 28 },
      weather: [{ id: 800, main: 'Clear', description: 'ciel dégagé', icon: '01d' }],
      wind: { speed: 5.5 },
      visibility: 10000,
      dt: Date.now()
    };

    service.getWeather('Dakar').subscribe((data) => {
      expect(data.name).toBe('Dakar');
    });

    const req = httpMock.expectOne('https://api.openweathermap.org/data/2.5/weather?q=Dakar&appid=f3e46ad6d9ca428e2b565ab3713f2300&units=metric&lang=fr');
    req.flush(mockResponse);
  });
});
