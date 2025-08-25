import { TestBed } from '@angular/core/testing';

import { SelectedOptionsService } from './selected-options.service';

describe('SelectedOptionsService', () => {
  let service: SelectedOptionsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SelectedOptionsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
