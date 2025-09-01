import { TestBed } from '@angular/core/testing';

import { AdReportService } from './ad-report.service';

describe('AdReportService', () => {
  let service: AdReportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdReportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
