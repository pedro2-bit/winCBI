import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypesObstaclesComponent } from './types-obstacles.component';

describe('TypesObstaclesComponent', () => {
  let component: TypesObstaclesComponent;
  let fixture: ComponentFixture<TypesObstaclesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypesObstaclesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TypesObstaclesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
