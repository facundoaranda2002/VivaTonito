import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Antologiacriolla2Component } from './antologiacriolla2.component';

describe('Antologiacriolla2Component', () => {
  let component: Antologiacriolla2Component;
  let fixture: ComponentFixture<Antologiacriolla2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Antologiacriolla2Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Antologiacriolla2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
