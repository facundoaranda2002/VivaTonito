import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VinoacontarComponent } from './vinoacontar.component';

describe('VinoacontarComponent', () => {
  let component: VinoacontarComponent;
  let fixture: ComponentFixture<VinoacontarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VinoacontarComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VinoacontarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
