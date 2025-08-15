import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecapitulatifFacturesComponent } from './recapitulatif-factures.component';

describe('RecapitulatifFacturesComponent', () => {
  let component: RecapitulatifFacturesComponent;
  let fixture: ComponentFixture<RecapitulatifFacturesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecapitulatifFacturesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecapitulatifFacturesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
