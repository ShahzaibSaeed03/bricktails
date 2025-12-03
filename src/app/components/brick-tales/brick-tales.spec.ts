import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrickTales } from './brick-tales';

describe('BrickTales', () => {
  let component: BrickTales;
  let fixture: ComponentFixture<BrickTales>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrickTales]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrickTales);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
