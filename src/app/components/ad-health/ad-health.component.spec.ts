import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdHealthComponent } from './ad-health.component';

describe('AdHealthComponent', () => {
  let component: AdHealthComponent;
  let fixture: ComponentFixture<AdHealthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdHealthComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdHealthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
