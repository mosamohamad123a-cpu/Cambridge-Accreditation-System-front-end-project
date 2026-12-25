import { TestBed } from '@angular/core/testing';

import { CenterContext } from './center-context';

describe('CenterContext', () => {
  let service: CenterContext;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CenterContext);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
