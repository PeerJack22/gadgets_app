import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GadgetFormPage } from './gadget-form.page';

describe('GadgetFormPage', () => {
  let component: GadgetFormPage;
  let fixture: ComponentFixture<GadgetFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GadgetFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
