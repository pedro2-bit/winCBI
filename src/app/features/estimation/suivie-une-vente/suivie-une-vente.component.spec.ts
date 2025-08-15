import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuivieUneVenteComponent } from './suivie-une-vente.component';

describe('SuivieUneVenteComponent', () => {
  let component: SuivieUneVenteComponent;
  let fixture: ComponentFixture<SuivieUneVenteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuivieUneVenteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuivieUneVenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
