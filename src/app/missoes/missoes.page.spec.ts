import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MissoesPage } from './missoes.page';

describe('MissoesPage', () => {
  let component: MissoesPage;
  let fixture: ComponentFixture<MissoesPage>;

  beforeEach((() => {
    fixture = TestBed.createComponent(MissoesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
