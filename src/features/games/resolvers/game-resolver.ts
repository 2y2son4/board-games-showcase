import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { GameCard } from '../models';
import { GamesStoreService } from '../../../core/services/details/games-store.service';
import { map, of } from 'rxjs';
import { HttpService } from '../../../core/services/http/http.service';

export const gameResolver: ResolveFn<GameCard> = (route) => {
  const store = inject(GamesStoreService);
  const http = inject(HttpService);
  const id = route.queryParamMap.get('id')!;

  if (store.games().length > 0) {
    const game = store.games().find((g) => g.id === id);
    if (game) return of(game);
  }

  return http.getGames().pipe(
    map((response) => {
      const games = response.games;
      store.set(games);
      const game = games.find((g) => g.id === id);
      if (!game) throw new Error(`Game not found: ${id}`);
      return game;
    }),
  );
};
