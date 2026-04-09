import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchBarComponent } from './search-bar.component.ts';

describe('SearchBarComponent', () => {
  let component: SearchBarComponent;
  let fixture: ComponentFixture<SearchBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBarComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit search event when city is entered', () => {
    spyOn(component.search, 'emit');
    component.city = 'Dakar';
    component.onSearch();
    expect(component.search.emit).toHaveBeenCalledWith('Dakar');
  });

  it('should clear city after search', () => {
    component.city = 'Thiès';
    component.onSearch();
    expect(component.city).toBe('');
  });

  it('should not emit search for empty city', () => {
    spyOn(component.search, 'emit');
    component.city = '   ';
    component.onSearch();
    expect(component.search.emit).not.toHaveBeenCalled();
  });
});
