import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormEliminar } from './form-eliminar';

describe('FormEliminar', () => {
  let component: FormEliminar;
  let fixture: ComponentFixture<FormEliminar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormEliminar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormEliminar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
