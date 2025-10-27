import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { CheckoutComponent } from './checkout.component';

describe('CheckoutComponent', () => {
  let component: CheckoutComponent;
  let fixture: ComponentFixture<CheckoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutComponent, ReactiveFormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CheckoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create the form with 7 controls', () => {
    expect(component.checkoutForm.contains('name')).toBeTruthy();
    expect(component.checkoutForm.contains('email')).toBeTruthy();
    expect(component.checkoutForm.contains('phone')).toBeTruthy();
    expect(component.checkoutForm.contains('address')).toBeTruthy();
    expect(component.checkoutForm.contains('cardNumber')).toBeTruthy();
    expect(component.checkoutForm.contains('expiryDate')).toBeTruthy();
    expect(component.checkoutForm.contains('securityCode')).toBeTruthy();
  });

  it('should make the name control required', () => {
    const control = component.checkoutForm.get('name');
    control?.setValue('');
    expect(control?.valid).toBeFalsy();
  });

  it('should make the email control required and validate email format', () => {
    const control = component.checkoutForm.get('email');
    control?.setValue('');
    expect(control?.valid).toBeFalsy();

    control?.setValue('test');
    expect(control?.valid).toBeFalsy();

    control?.setValue('test@test.com');
    expect(control?.valid).toBeTruthy();
  });

  it('should make the phone control required', () => {
    const control = component.checkoutForm.get('phone');
    control?.setValue('');
    expect(control?.valid).toBeFalsy();
  });

  it('should make the address control required', () => {
    const control = component.checkoutForm.get('address');
    control?.setValue('');
    expect(control?.valid).toBeFalsy();
  });

  it('should validate the cardNumber control', () => {
    const control = component.checkoutForm.get('cardNumber');
    control?.setValue('123456789012345'); // less than 16
    expect(control?.valid).toBeFalsy();

    control?.setValue('12345678901234567'); // more than 16
    expect(control?.valid).toBeFalsy();

    control?.setValue('123456789012345a'); // not numeric
    expect(control?.valid).toBeFalsy();

    control?.setValue('1234567890123456'); // valid
    expect(control?.valid).toBeTruthy();
  });

  it('should validate the securityCode control', () => {
    const control = component.checkoutForm.get('securityCode');
    control?.setValue('12'); // less than 3
    expect(control?.valid).toBeFalsy();

    control?.setValue('1234'); // more than 3
    expect(control?.valid).toBeFalsy();

    control?.setValue('12a'); // not numeric
    expect(control?.valid).toBeFalsy();

    control?.setValue('123'); // valid
    expect(control?.valid).toBeTruthy();
  });

  it('should disable the submit button if the form is invalid', () => {
    const compiled = fixture.nativeElement;
    const submitButton = compiled.querySelector('button[type="submit"]');
    expect(submitButton.disabled).toBeTruthy();
  });

  it('should enable the submit button if the form is valid', () => {
    component.checkoutForm.get('name')?.setValue('Test Name');
    component.checkoutForm.get('email')?.setValue('test@test.com');
    component.checkoutForm.get('phone')?.setValue('123456789');
    component.checkoutForm.get('address')?.setValue('Test Address');
    component.checkoutForm.get('cardNumber')?.setValue('1234567890123456');
    component.checkoutForm.get('expiryDate')?.setValue('12/25');
    component.checkoutForm.get('securityCode')?.setValue('123');
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const submitButton = compiled.querySelector('button[type="submit"]');
    expect(submitButton.disabled).toBeFalsy();
  });
});
