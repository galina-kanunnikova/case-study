import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DigitizeScannedFormTaskComponent } from './digitize-scanned-form-task-component';

describe('DigitizeScannedFormTaskComponent', () => {
  let component: DigitizeScannedFormTaskComponent;
  let fixture: ComponentFixture<DigitizeScannedFormTaskComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DigitizeScannedFormTaskComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DigitizeScannedFormTaskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
