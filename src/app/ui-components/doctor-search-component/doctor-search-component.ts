import {Component, inject, output} from '@angular/core';
import {Doctor} from '../../models/doctor.model';
import {DoctorSearchStore} from './doctor-search.store';

@Component({
  selector: 'app-doctor-search-component',
  imports: [],
  templateUrl: './doctor-search-component.html',
  styleUrl: './doctor-search-component.css',
})
export class DoctorSearchComponent {
  readonly doctorSelected = output<Doctor>();

  protected readonly store = inject(DoctorSearchStore);

  protected onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.store.search(value);
  }

  protected onSelect(doctor: Doctor): void {
    this.doctorSelected.emit(doctor);
    this.store.clear();
  }
}
