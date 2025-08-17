import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChabucaComponent } from './chabuca.component';

describe('ChabucaComponent', () => {
  let component: ChabucaComponent;
  let fixture: ComponentFixture<ChabucaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChabucaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChabucaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
