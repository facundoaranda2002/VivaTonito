import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlorazulComponent } from './florazul.component';

describe('FlorazulComponent', () => {
  let component: FlorazulComponent;
  let fixture: ComponentFixture<FlorazulComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlorazulComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FlorazulComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
