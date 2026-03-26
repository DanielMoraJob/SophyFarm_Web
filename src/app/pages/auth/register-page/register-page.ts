import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CreateUserRequest } from '../../dashboard/users-page/interfaces/user.interface';
import { UsersService } from '../../dashboard/users-page/services/users.service';

@Component({
  selector: 'app-register-page',
  imports: [ReactiveFormsModule],
  templateUrl: './register-page.html',
  styleUrl: './register-page.css',
})
export class RegisterPage {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private userService = inject(UsersService);

  // 🔥 Signals
  loading = signal(false);
  errorMessage = signal('');

  form = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    rol: [1, Validators.required],
    password: ['', [Validators.required, Validators.minLength(4)]],
    status: [1, Validators.required],
  });

  onSubmit() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    const body : CreateUserRequest = {
      ...this.form.getRawValue(),
      createdBy: 'admin',
      createdAt: new Date().toISOString()
    };

    console.log('Body enviado:', body);

    this.userService.createUser(body).subscribe({
      next: () => {
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.errorMessage.set(err.error.message);
        this.loading.set(false);
      }
    });

  }
}
