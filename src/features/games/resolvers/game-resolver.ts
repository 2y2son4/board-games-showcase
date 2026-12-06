import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { GameCard } from '../models';
import { GamesStoreService } from '../../../core/services/details/games-store.service';
import { of } from 'rxjs';

export const gameResolver: ResolveFn<GameCard> = (route) => {
  // const store = inject(GamesStoreService);
  // const id = route.queryParamMap.get('id')!;
  // return store.getGameById(id);

    const store = inject(GamesStoreService);
    const id = route.queryParamMap.get('id')!;

    console.log('Resolver - id:', id);
    console.log('Resolver - store length:', store.games().length);

    const game = store.games().find((g) => g.id === id);
    console.log('Resolver - found:', game);

    return of(game!);
};
