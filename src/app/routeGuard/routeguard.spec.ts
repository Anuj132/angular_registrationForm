import { TestBed } from '@angular/core/testing';

import { Routeguard } from './routeguard';

describe('Routeguard', () => {
  let service: Routeguard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Routeguard);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
