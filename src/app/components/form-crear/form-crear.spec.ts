import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormCrear } from './form-crear';

describe('FormCrear', () => {
  let component: FormCrear;
  let fixture: ComponentFixture<FormCrear>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormCrear]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormCrear);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
