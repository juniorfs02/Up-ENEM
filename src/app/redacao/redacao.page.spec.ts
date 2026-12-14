import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RedacaoPage } from './redacao.page';

describe('RedacaoPage', () => {
  let component: RedacaoPage;
  let fixture: ComponentFixture<RedacaoPage>;

  beforeEach((() => {
    fixture = TestBed.createComponent(RedacaoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
