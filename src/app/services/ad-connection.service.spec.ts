import { TestBed } from '@angular/core/testing';

import { AdConnectionService } from './ad-connection.service';

describe('AdConnectionService', () => {
  let service: AdConnectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdConnectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
