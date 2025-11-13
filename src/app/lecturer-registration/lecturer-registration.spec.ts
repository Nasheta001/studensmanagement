import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LecturerRegistration } from './lecturer-registration';

describe('LecturerRegistration', () => {
  let component: LecturerRegistration;
  let fixture: ComponentFixture<LecturerRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LecturerRegistration]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LecturerRegistration);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
