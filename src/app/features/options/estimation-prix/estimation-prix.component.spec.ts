import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstimationPrixComponent } from './estimation-prix.component';

describe('EstimationPrixComponent', () => {
  let component: EstimationPrixComponent;
  let fixture: ComponentFixture<EstimationPrixComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstimationPrixComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EstimationPrixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
