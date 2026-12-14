import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AjudaRedacaoPage } from './ajuda-redacao.page';

describe('AjudaRedacaoPage', () => {
  let component: AjudaRedacaoPage;
  let fixture: ComponentFixture<AjudaRedacaoPage>;

  beforeEach((() => {
    fixture = TestBed.createComponent(AjudaRedacaoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
