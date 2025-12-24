import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivecyPolicey } from './privecy-policey';

describe('PrivecyPolicey', () => {
  let component: PrivecyPolicey;
  let fixture: ComponentFixture<PrivecyPolicey>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrivecyPolicey]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivecyPolicey);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
