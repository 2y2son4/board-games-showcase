import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { GameCard } from '../../models';

@Component({
  selector: 'app-game-details',
  imports: [],
  templateUrl: './game-details.component.html',
  styleUrl: './game-details.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GameDetailsComponent {
  readonly #route = inject(ActivatedRoute);

  readonly #routeData = toSignal(this.#route.data, { requireSync: true });
  readonly game = computed(() => this.#routeData()['game'] as GameCard);

  goBack(): void {
    this.#route.queryParamMap.subscribe((params) => {
      const previousUrl = params.get('previousUrl');
      if (previousUrl) {
        window.history.back();
      } else {
        window.location.href = '/games';
      }
    });
  }
}
