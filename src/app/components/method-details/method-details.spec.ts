import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MethodDetails } from './method-details.component';

describe('MethodDetails', () => {
  let component: MethodDetails;
  let fixture: ComponentFixture<MethodDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MethodDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MethodDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
