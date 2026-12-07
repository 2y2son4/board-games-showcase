import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';

import { CommonFunctionsService } from '../../../../core/functions/common/common-functions.service';
import { HttpService } from '../../../../core/services/http/http.service';
import { GameCard } from '../../models';
import { GameDetailsComponent } from './game-details.component';

const game: GameCard = {
  id: 'test-game',
  name: 'Test Game',
  editor: 'Test Publisher',
  year: 2024,
  types: ['Strategy', 'Family'],
  language: 'en',
  players: [2, 4],
  time: 60,
  complexity: 3,
  rate: 8,
  image: 'test-game',
  isPlayed: false,
  age: 10,
  bggReference: 12345,
  size: 'm',
};

describe('GameDetailsComponent', () => {
  let component: GameDetailsComponent;
  let fixture: ComponentFixture<GameDetailsComponent>;
  let router: { navigate: jest.Mock };

  beforeEach(async () => {
    router = { navigate: jest.fn() };

    await TestBed.configureTestingModule({
      imports: [GameDetailsComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            data: of({ game }),
          },
        },
        { provide: Router, useValue: router },
        {
          provide: HttpService,
          useValue: { gamesImageBase: 'assets/games' },
        },
        CommonFunctionsService,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(GameDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should render the game resolved from route data', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(component.game()).toEqual(game);
    expect(element.querySelector('.gotd__name')?.textContent).toContain(
      'Test Game',
    );
    expect(element.querySelector('.gotd__name')?.textContent).toContain(
      '(2024)',
    );
    expect(element.querySelector('.gotd__card-title')?.textContent).toContain(
      'Test Publisher',
    );
    expect(element.querySelector('.gotd__image')?.getAttribute('alt')).toBe(
      'Test Game',
    );
    expect(element.querySelector('.gotd__time')?.textContent).toContain('1 h');
    expect(element.querySelector('.gotd__bgg-badge')).not.toBeNull();
  });

  it('should format durations in minutes and hours', () => {
    expect(component.formatDuration(30)).toBe('30 min');
    expect(component.formatDuration(60)).toBe('1 h');
    expect(component.formatDuration(120)).toBe('2 h');
  });

  it('should navigate to the games route', () => {
    component.goBack();

    expect(router.navigate).toHaveBeenCalledWith(['/games']);
  });
});
