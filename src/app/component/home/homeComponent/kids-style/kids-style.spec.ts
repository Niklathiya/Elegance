import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KidsStyle } from './kids-style';

describe('KidsStyle', () => {
  let component: KidsStyle;
  let fixture: ComponentFixture<KidsStyle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KidsStyle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KidsStyle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
