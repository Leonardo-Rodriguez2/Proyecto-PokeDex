import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pokemon-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pokemon.card.component.html',
  styleUrls: ['./pokemon.card.component.css']
})
export class PokemonCardComponent {
  @Input() pokemons: any[] = [];
  @Output() cardClicked = new EventEmitter<any>();

  onCardClick(pokemon: any): void {
    this.cardClicked.emit(pokemon);
  }
}