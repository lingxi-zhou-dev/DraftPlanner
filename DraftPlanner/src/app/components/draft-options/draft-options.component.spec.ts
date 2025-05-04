import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DraftOptionsComponent } from './draft-options.component';

describe('DraftOptionsComponent', () => {
  let component: DraftOptionsComponent;
  let fixture: ComponentFixture<DraftOptionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DraftOptionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DraftOptionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
