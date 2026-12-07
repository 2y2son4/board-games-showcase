// services/games-store.service.ts
import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { GameCard } from '../../../features/games/models';

@Injectable({ providedIn: 'root' })
export class GamesStoreService {
  #games = signal<GameCard[]>([]);
  readonly games = this.#games.asReadonly();

  set(games: GameCard[]): void {
    this.#games.set(games);
  }

  getGameById(id: string): Observable<GameCard> {
    const game = this.#games().find(g => g.id === id);
    return of(game!);
  }
}
