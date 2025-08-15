import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClasseDiametreComponent } from './classe-diametre.component';

describe('ClasseDiametreComponent', () => {
  let component: ClasseDiametreComponent;
  let fixture: ComponentFixture<ClasseDiametreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClasseDiametreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClasseDiametreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
