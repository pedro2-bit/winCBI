import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FamilleQualiteComponent } from './famille-qualite.component';

describe('FamilleQualiteComponent', () => {
  let component: FamilleQualiteComponent;
  let fixture: ComponentFixture<FamilleQualiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FamilleQualiteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FamilleQualiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
