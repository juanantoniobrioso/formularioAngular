import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormEditar } from './form-editar';

describe('FormEditar', () => {
  let component: FormEditar;
  let fixture: ComponentFixture<FormEditar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormEditar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormEditar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
