import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fottercomponent } from './fottercomponent';

describe('Fottercomponent', () => {
  let component: Fottercomponent;
  let fixture: ComponentFixture<Fottercomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Fottercomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fottercomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
