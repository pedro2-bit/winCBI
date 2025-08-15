import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LotsEstimationComponent } from './lots-estimation.component';

describe('LotsEstimationComponent', () => {
  let component: LotsEstimationComponent;
  let fixture: ComponentFixture<LotsEstimationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LotsEstimationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LotsEstimationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
