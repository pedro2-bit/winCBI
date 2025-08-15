import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PourcentageRabaisComponent } from './pourcentage-rabais.component';

describe('PourcentageRabaisComponent', () => {
  let component: PourcentageRabaisComponent;
  let fixture: ComponentFixture<PourcentageRabaisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PourcentageRabaisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PourcentageRabaisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
