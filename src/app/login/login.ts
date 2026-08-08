import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly fb = inject(FormBuilder);

  isSubmitting = false;
  showPassword = false;
  serverError = '';

  // Custom cross-field validator
  private readonly passwordMatchValidator = (
    control: AbstractControl
  ): ValidationErrors | null => {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (!password || !confirmPassword) {
      return null;
    }

    return password === confirmPassword ? null : { passwordMismatch: true };
  };

  // Strictly typed + non-nullable reactive form
  loginForm = this.fb.nonNullable.group(
    {
      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/)
        ]
      ],

      confirmPassword: [
        '',
        Validators.required
      ],

      rememberMe: [false]
    },
    {
      validators: this.passwordMatchValidator
    }
  );

  constructor() {
    // Emits whenever a form value changes
    this.loginForm.valueChanges.subscribe((value) => {
      console.log('Form Value:', value);
    });

    // Emits whenever form status changes 
    this.loginForm.statusChanges.subscribe((status) => {
      console.log('Form Status:', status);
    });
  }

  get email() {
    return this.loginForm.controls.email;
  }

  get password() {
    return this.loginForm.controls.password;
  }

  get confirmPassword() {
    return this.loginForm.controls.confirmPassword;
  }

  onSubmit(): void {
    // Mark all fields as touched
    // so validation messages become visible

    if(this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.serverError = '';
    this.isSubmitting = true;

    // Since form is nonNullable, values don't contain null and can be safely accessed
    const loginData = this.loginForm.getRawValue();

    console.log('Login Data:', loginData);

    // Simulating API call
    setTimeout(() => {
      this.isSubmitting = false;

    }, 1500);
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  resetForm(): void {
    this.loginForm.reset();
    this.serverError = '';
  }

  // Example of patchValue()
  loadUserData(): void {
    this.loginForm.patchValue({
      email: 'user@example.com',
      rememberMe: true
    });
  }

  // Example of setValue()
  setCompleteForm(): void {
    this.loginForm.setValue({
      email: 'user@example.com',
      password: 'SecurePass123!',
      confirmPassword: 'SecurePass123!',
      rememberMe: true
    });
  }
}