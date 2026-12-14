import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DatasInfoPage } from './datas-info.page';

describe('DatasInfoPage', () => {
  let component: DatasInfoPage;
  let fixture: ComponentFixture<DatasInfoPage>;

  beforeEach((() => {
    fixture = TestBed.createComponent(DatasInfoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
