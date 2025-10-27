import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OperatorChatComponent } from './operator-chat.component';

describe('OperatorChatComponent', () => {
  let component: OperatorChatComponent;
  let fixture: ComponentFixture<OperatorChatComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OperatorChatComponent]
    });
    fixture = TestBed.createComponent(OperatorChatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
