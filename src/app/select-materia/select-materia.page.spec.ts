import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectMateriaPage } from './select-materia.page';

describe('SelectMateriaPage', () => {
  let component: SelectMateriaPage;
  let fixture: ComponentFixture<SelectMateriaPage>;

  beforeEach((() => {
    fixture = TestBed.createComponent(SelectMateriaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
