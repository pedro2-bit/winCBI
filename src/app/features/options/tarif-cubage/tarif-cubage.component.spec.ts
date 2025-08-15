import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarifCubageComponent } from './tarif-cubage.component';

describe('TarifCubageComponent', () => {
  let component: TarifCubageComponent;
  let fixture: ComponentFixture<TarifCubageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarifCubageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TarifCubageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
