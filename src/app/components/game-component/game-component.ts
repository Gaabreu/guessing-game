import { CommonModule } from '@angular/common';
import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GameService } from '../../services/game-service';

@Component({
  selector: 'app-game-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './game-component.html',
  styleUrl: './game-component.scss'
})
export class GameComponent {

  //O serviço também pode ser injetado da seguinte forma:
  protected gameService = inject(GameService);

  //Ou como sempre foi utilizado anteriormente:
  //constructor(protected gameService: GameService){};

  guess: WritableSignal<number | null> = signal(null);

  public submitGuess(): void {
    const guessValue = this.guess();

    if (guessValue !== null) {
      this.gameService.checkGuess(guessValue);
      this.guess.set(null);
    }
  }

  public resetGame(): void {
    this.gameService.resetGame();
    this.guess.set(null);
  } 

}
