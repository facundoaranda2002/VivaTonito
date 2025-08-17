import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeriodismoComponent } from './periodismo.component';

describe('PeriodismoComponent', () => {
  let component: PeriodismoComponent;
  let fixture: ComponentFixture<PeriodismoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PeriodismoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PeriodismoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
