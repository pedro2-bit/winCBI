import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeProduitsComponent } from './type-produits.component';

describe('TypeProduitsComponent', () => {
  let component: TypeProduitsComponent;
  let fixture: ComponentFixture<TypeProduitsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypeProduitsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TypeProduitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
