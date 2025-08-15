import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TigesComponent } from './tiges.component';

describe('TigesComponent', () => {
  let component: TigesComponent;
  let fixture: ComponentFixture<TigesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TigesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TigesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
