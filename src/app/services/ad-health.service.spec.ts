import { TestBed } from '@angular/core/testing';

import { AdHealthService } from './ad-health.service';

describe('AdHealthService', () => {
  let service: AdHealthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdHealthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
