import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WeatherCardComponent } from './weather-card.component';
import { WeatherData } from '../../models/weather.model';

describe('WeatherCardComponent', () => {
  let component: WeatherCardComponent;
  let fixture: ComponentFixture<WeatherCardComponent>;

  const mockWeather: WeatherData = {
    name: 'Dakar',
    sys: { country: 'SN' },
    main: {
      temp: 25,
      humidity: 60,
      feels_like: 27,
      temp_min: 22,
      temp_max: 28
    },
    weather: [{
      id: 800,
      main: 'Clear',
      description: 'ciel dégagé',
      icon: '01d'
    }],
    wind: { speed: 5.5 },
    visibility: 10000,
    dt: Date.now()
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeatherCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(WeatherCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return weather icon URL', () => {
    component.weather = mockWeather;
    const iconUrl = component.getIcon();
    expect(iconUrl).toContain('openweathermap.org');
    expect(iconUrl).toContain('01d');
  });

  it('should format current date', () => {
    const date = component.currentDate;
    expect(date).toContain(new Date().getFullYear());
  });
});
