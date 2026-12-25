import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageCertificates } from './manage-certificates';

describe('ManageCertificates', () => {
  let component: ManageCertificates;
  let fixture: ComponentFixture<ManageCertificates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageCertificates],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageCertificates);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
