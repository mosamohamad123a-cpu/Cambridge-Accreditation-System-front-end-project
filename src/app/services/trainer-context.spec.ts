import { TestBed } from '@angular/core/testing';

import { TrainerContext } from './trainer-context';

describe('TrainerContext', () => {
  let service: TrainerContext;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TrainerContext);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
