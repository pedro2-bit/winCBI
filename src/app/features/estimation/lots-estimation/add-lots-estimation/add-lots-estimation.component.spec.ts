import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddLotsEstimationComponent } from './add-lots-estimation.component';

describe('AddLotsEstimationComponent', () => {
  let component: AddLotsEstimationComponent;
  let fixture: ComponentFixture<AddLotsEstimationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddLotsEstimationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddLotsEstimationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
