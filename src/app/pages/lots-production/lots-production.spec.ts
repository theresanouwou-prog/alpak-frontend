import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LotsProduction } from './lots-production';

describe('LotsProduction', () => {
  let component: LotsProduction;
  let fixture: ComponentFixture<LotsProduction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LotsProduction]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LotsProduction);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
