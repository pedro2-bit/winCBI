import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarifSpecifiqueComponent } from './tarif-specifique.component';

describe('TarifSpecifiqueComponent', () => {
  let component: TarifSpecifiqueComponent;
  let fixture: ComponentFixture<TarifSpecifiqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarifSpecifiqueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TarifSpecifiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
