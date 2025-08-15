import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HauteurMoyenneComponent } from './hauteur-moyenne.component';

describe('HauteurMoyenneComponent', () => {
  let component: HauteurMoyenneComponent;
  let fixture: ComponentFixture<HauteurMoyenneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HauteurMoyenneComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HauteurMoyenneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
