import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatieresPremieres } from './matieres-premieres';

describe('MatieresPremieres', () => {
  let component: MatieresPremieres;
  let fixture: ComponentFixture<MatieresPremieres>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatieresPremieres]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatieresPremieres);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
