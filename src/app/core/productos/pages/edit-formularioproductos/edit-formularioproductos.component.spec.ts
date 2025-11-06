import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditFormularioproductosComponent } from './edit-formularioproductos.component';

describe('EditFormularioproductosComponent', () => {
  let component: EditFormularioproductosComponent;
  let fixture: ComponentFixture<EditFormularioproductosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditFormularioproductosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditFormularioproductosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
