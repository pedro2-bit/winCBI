import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClasseCirconferenceComponent } from './classe-circonference.component';

describe('ClasseCirconferenceComponent', () => {
  let component: ClasseCirconferenceComponent;
  let fixture: ComponentFixture<ClasseCirconferenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClasseCirconferenceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClasseCirconferenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
