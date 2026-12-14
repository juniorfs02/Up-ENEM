import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CitacoesPage } from './citacoes.page';

describe('CitacoesPage', () => {
  let component: CitacoesPage;
  let fixture: ComponentFixture<CitacoesPage>;

  beforeEach((() => {
    fixture = TestBed.createComponent(CitacoesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
