import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BatchPage } from './batch-page';

describe('BatchPage', () => {
  let component: BatchPage;
  let fixture: ComponentFixture<BatchPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BatchPage],
    }).compileComponents();

    fixture = TestBed.createComponent(BatchPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
