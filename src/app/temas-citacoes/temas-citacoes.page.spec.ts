import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemasCitacoesPage } from './temas-citacoes.page';

describe('TemasCitacoesPage', () => {
  let component: TemasCitacoesPage;
  let fixture: ComponentFixture<TemasCitacoesPage>;

  beforeEach((() => {
    fixture = TestBed.createComponent(TemasCitacoesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
