import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { signal } from '@angular/core';
import {AppFrameComponent} from './app-frame-component';
import {TasksStore} from '../../state/tasks.store';

function createTasksStoreMock() {
  return {
    openCount: signal(0),
    closedCount: signal(0),
    openTasks: signal([]),
    closedTasks: signal([]),
    loading: signal(false),
    error: signal(null),
    loadOpenTasks: jasmine.createSpy('loadOpenTasks'),
    loadClosedTasks: jasmine.createSpy('loadClosedTasks'),
    submitTask: jasmine.createSpy('submitTask'),
  };
}

describe('AppFrameComponent', () => {
  let fixture: ComponentFixture<AppFrameComponent>;
  let component: AppFrameComponent;
  let tasksStoreMock: ReturnType<typeof createTasksStoreMock>;

  beforeEach(async () => {
    tasksStoreMock = createTasksStoreMock();

    await TestBed.configureTestingModule({
      imports: [AppFrameComponent],
      providers: [
        provideRouter([]),
        { provide: TasksStore, useValue: tasksStoreMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AppFrameComponent);
    component = fixture.componentInstance;
  });

  it('soll erstellt werden', () => {
    expect(component).toBeTruthy();
  });

  it('lädt offene und geschlossene Tasks beim Erzeugen', () => {
    expect(tasksStoreMock.loadOpenTasks).toHaveBeenCalledTimes(1);
    expect(tasksStoreMock.loadClosedTasks).toHaveBeenCalledTimes(1);
  });

  it('zeigt die Anzahl der offenen und geschlossenen Tasks in der Sidebar', () => {
    tasksStoreMock.openCount.set(7);
    tasksStoreMock.closedCount.set(42);
    fixture.detectChanges();

    const sidebarText: string =
      fixture.nativeElement.querySelector('aside')?.textContent ?? '';
    expect(sidebarText).toContain('7');
    expect(sidebarText).toContain('42');
  });

  it('hat eine Navigations-Landmark mit zugänglichem Label', () => {
    fixture.detectChanges();
    const aside = fixture.nativeElement.querySelector('aside');
    expect(aside?.getAttribute('aria-label')).toBe('Hauptnavigation');
  });

  it('rendert Navigations-Links für offene und geschlossene Tasks', () => {
    fixture.detectChanges();
    const links = Array.from(
      fixture.nativeElement.querySelectorAll('a'),
    ) as HTMLAnchorElement[];
    const routerLinks = links.map((a) => a.getAttribute('routerLink'));
    expect(routerLinks).toContain('/tasks/open');
    expect(routerLinks).toContain('/tasks/closed');
  });
});
