import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ControlesQualite } from './controles-qualite';

describe('ControlesQualite', () => {
  let component: ControlesQualite;
  let fixture: ComponentFixture<ControlesQualite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ControlesQualite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ControlesQualite);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
