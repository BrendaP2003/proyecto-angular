import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FondoglobalComponent } from './fondoglobal.component';

describe('FondoglobalComponent', () => {
  let component: FondoglobalComponent;
  let fixture: ComponentFixture<FondoglobalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FondoglobalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FondoglobalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
