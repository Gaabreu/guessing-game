import { computed, Injectable, Signal, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private readonly min: number = 1;
  private readonly max: number = 100;


  private secretNumber = Math.floor(Math.random() * (this.max - this.min + 1)) + this.min;


  //Signals recebem 2 args, o primeiro sendo o valor inicial do signal
  //Aproveitando também e adicionando tipagens para os dados
  attempts: WritableSignal<number> = signal(0);
  message: WritableSignal<string> = signal('Adivinhe o número entre 1 e 100!');
  isGameOver: WritableSignal<boolean> = signal(false);

  //Computed são signals que trazem o valor reativo da expressão, mas apenas para leitura (readonly)
  //isGameOver e attemps são chamado como função pois são signals
  finalMessage: Signal<string> = computed(() => this.isGameOver() ? `Parabéns! Você acertou o número ${this.secretNumber} em ${this.attempts()} tentativas.` : '');


  public checkGuess(guess: number): void {

    if (this.isGameOver()) {
      return;
    }

    //É possivel alterar o valor de uma signal utilizando update, assim, conseguimos utilizar o valor antigo para fazer uma atulização como por exemplo, incrementar um valor
    this.attempts.update(count => count + 1);

    if (guess === this.secretNumber) {
      //Também é possível mudar completamente o valor da signal utilizando a função de set
      this.message.set('Parabéns, você acertou!');
      this.isGameOver.set(true);
    } else if (guess > this.secretNumber) {
      this.message.set('O número secreto é menor');
    } else {
      this.message.set('O número secreto é maior');
    }
  }

  public resetGame(): void {
    this.secretNumber = Math.floor(Math.random() * (this.max - this.min + 1)) + this.min;
    this.attempts.set(0);
    this.message.set('Adivinhe o número entre 1 e 100!');
    this.isGameOver.set(false);
  }
}


  
