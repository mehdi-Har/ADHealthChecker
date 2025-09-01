import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GposComponent } from './gpos.component';

describe('GposComponent', () => {
  let component: GposComponent;
  let fixture: ComponentFixture<GposComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GposComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GposComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
