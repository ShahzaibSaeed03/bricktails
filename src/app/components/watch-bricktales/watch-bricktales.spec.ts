import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WatchBricktales } from './watch-bricktales';

describe('WatchBricktales', () => {
  let component: WatchBricktales;
  let fixture: ComponentFixture<WatchBricktales>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WatchBricktales]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WatchBricktales);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
