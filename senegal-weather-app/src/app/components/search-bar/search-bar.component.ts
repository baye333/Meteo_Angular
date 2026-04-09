import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,  //ceci permet de  rendre le composant indépendant et réutilisable dans d'autres parties de l'application sans avoir besoin de l'inclure dans un module spécifique  
  imports: [FormsModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css'
})
export class SearchBarComponent {
  @Output() search = new EventEmitter<string>();
  city = '';

  onSearch(): void {
    if (this.city.trim()) {
      this.search.emit(this.city.trim());
      this.city = '';
    }
  }
}
