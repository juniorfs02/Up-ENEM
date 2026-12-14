import { TestBed } from '@angular/core/testing';

import { MissoesService } from './missoes.service';

describe('MissoesService', () => {
  let service: MissoesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MissoesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
