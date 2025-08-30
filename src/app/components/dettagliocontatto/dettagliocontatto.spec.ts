import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dettagliocontatto } from './dettagliocontatto';

describe('Dettagliocontatto', () => {
  let component: Dettagliocontatto;
  let fixture: ComponentFixture<Dettagliocontatto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dettagliocontatto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dettagliocontatto);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
