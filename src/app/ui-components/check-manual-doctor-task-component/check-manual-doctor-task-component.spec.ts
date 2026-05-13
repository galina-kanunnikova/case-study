import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckManualDoctorTaskComponent } from './check-manual-doctor-task-component';

describe('CheckManualDoctorTaskComponent', () => {
  let component: CheckManualDoctorTaskComponent;
  let fixture: ComponentFixture<CheckManualDoctorTaskComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckManualDoctorTaskComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckManualDoctorTaskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
