import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

import { NgOptimizedImage } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';

import { GameCard } from '../../models';
import { CommonFunctionsService } from '../../../../core/functions/common/common-functions.service';
import { HttpService } from '../../../../core/services/http/http.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-game-details',
  imports: [MatButtonModule, MatChipsModule, MatIconModule, NgOptimizedImage],
  templateUrl: './game-details.component.html',
  styleUrls: [
    '../../../../core/styles/game-details.scss',
    './game-details.component.scss'
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GameDetailsComponent {
  readonly #route = inject(ActivatedRoute);
  readonly #router = inject(Router);
  readonly #httpService = inject(HttpService);
  readonly commonFunctions = inject(CommonFunctionsService);

  readonly #routeData = toSignal(this.#route.data, { requireSync: true });
  readonly game = computed(() => this.#routeData()['game'] as GameCard);

  readonly gamesImageBase: string;

  constructor() {
    this.gamesImageBase = this.#httpService.gamesImageBase;
  }

  goBack(): void {
    void this.#router.navigate(['/games']);
  }

  formatDuration(minutes: number): string {
    if (minutes < 59) {
      return `${minutes} min`;
    }

    const hours = minutes / 60;
    return hours === 1 ? '1 h' : `${hours} h`;
  }
}
