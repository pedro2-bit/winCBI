import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportCoordonnesComponent } from './export-coordonnes.component';

describe('ExportCoordonnesComponent', () => {
  let component: ExportCoordonnesComponent;
  let fixture: ComponentFixture<ExportCoordonnesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExportCoordonnesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExportCoordonnesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
