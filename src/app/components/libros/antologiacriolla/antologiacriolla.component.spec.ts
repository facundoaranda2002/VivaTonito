import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AntologiacriollaComponent } from './antologiacriolla.component';

describe('AntologiacriollaComponent', () => {
  let component: AntologiacriollaComponent;
  let fixture: ComponentFixture<AntologiacriollaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AntologiacriollaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AntologiacriollaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
