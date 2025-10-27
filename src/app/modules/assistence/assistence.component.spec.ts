import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssistenceComponent } from './assistence.component';

describe('AssistenceComponent', () => {
  let component: AssistenceComponent;
  let fixture: ComponentFixture<AssistenceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AssistenceComponent]
    });
    fixture = TestBed.createComponent(AssistenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
