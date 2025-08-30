import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Contattouno } from './contattouno';

describe('Contattouno', () => {
  let component: Contattouno;
  let fixture: ComponentFixture<Contattouno>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contattouno]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Contattouno);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
