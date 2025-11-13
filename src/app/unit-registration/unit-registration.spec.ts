import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnitRegistration } from './unit-registration';

describe('UnitRegistration', () => {
  let component: UnitRegistration;
  let fixture: ComponentFixture<UnitRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UnitRegistration]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnitRegistration);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
