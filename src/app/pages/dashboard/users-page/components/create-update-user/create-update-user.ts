import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-create-update-user',
  imports: [ReactiveFormsModule],
  templateUrl: './create-update-user.html',
  styleUrl: './create-update-user.css',
})
export class CreateUpdateUser implements OnInit {

  private fb = inject(FormBuilder);
  public router = inject(Router);
  private route = inject(ActivatedRoute);
  private userService = inject(UsersService);

  loading = signal(false);
  errorMessage = signal('');
  userId = signal<number | null>(null);

  isEditMode = computed(() => this.userId() !== null);

  form = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    rol: [1, Validators.required],
    password: ['', [Validators.minLength(4)]],
    status: [1, Validators.required]
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.userId.set(+id);
      this.loadUser(+id);
    }
  }

  loadUser(id: number) {
    this.loading.set(true);

    this.userService.getUserById(id).subscribe({
      next: (user) => {
        this.form.patchValue({
          firstName: user.data.firstName,
          lastName: user.data.lastName,
          email: user.data.email,
          rol: user.data.rol,
          status: user.data.status,
        });

        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Error cargando usuario');
        this.loading.set(false);
      }
    });
  }

  onSubmit() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    const formValue = this.form.getRawValue();

    if (this.isEditMode()) {

      const body = {
        ...formValue,
        userId: this.userId()!,
        modifiedBy: 'admin',
        modifiedAt: new Date().toISOString()
      };

      this.userService.updateUser(body).subscribe({
        next: () => {
          this.router.navigate(['/users']);
        },
        error: (err) => {
          this.errorMessage.set(err.error.message);
          this.loading.set(false);
        }
      });

    } else {

      const body = {
        ...formValue,
        createdBy: 'admin',
        createdAt: new Date().toISOString()
      };

      this.userService.createUser(body).subscribe({
        next: () => {
          this.router.navigate(['/users']);
        },
        error: (err) => {
          this.errorMessage.set(err.error.message);
          this.loading.set(false);
        }
      });
    }
  }
}
