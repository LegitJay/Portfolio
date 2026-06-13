import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroReelComponent } from './hero-reel.component';

describe('HeroReelComponent', () => {
  let component: HeroReelComponent;
  let fixture: ComponentFixture<HeroReelComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HeroReelComponent]
    });
    fixture = TestBed.createComponent(HeroReelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
