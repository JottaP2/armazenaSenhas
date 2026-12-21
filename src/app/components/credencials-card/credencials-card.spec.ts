import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CredencialsCard } from './credencials-card';

describe('CredencialsCard', () => {
  let component: CredencialsCard;
  let fixture: ComponentFixture<CredencialsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CredencialsCard],
    }).compileComponents();

    fixture = TestBed.createComponent(CredencialsCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
