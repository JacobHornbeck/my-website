import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResumeV2Component } from './resume-v2.component';

describe('ResumeV2Component', () => {
  let component: ResumeV2Component;
  let fixture: ComponentFixture<ResumeV2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResumeV2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResumeV2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
