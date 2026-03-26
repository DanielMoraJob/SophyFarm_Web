import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { UsersService } from './services/users.service';
import { User } from './interfaces/user.interface';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import { UserRole, UserStatus } from '../../../shared/enums/users.enums';

@Component({
  selector: 'app-users-page',
  imports: [RouterLink, NgClass],
  templateUrl: './users-page.html',
  styleUrl: './users-page.css',
})
export class UsersPage implements OnInit{

  private userService = inject(UsersService);

  public userList = signal<User[]>([]);
  public UserStatus = UserStatus;

  ngOnInit() {
    this.userService.getUsers().subscribe({
      next: (response) => {
        this.userList.set(response.data);
      },
      error: (err) => {
        console.error('Error al obtener los usuarios:', err);
      }
    });
  }

  getRoleLabel(role: number): string {
    switch (role) {
      case UserRole.ADMIN:
        return 'Administrador';
      case UserRole.ASSISTANT:
        return 'Asistente';
      default:
        return 'Desconocido';
    }
  }

  deleteUser(id: number) {
    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.userList.update(users => users.filter(user => user.userId !== id));
      },
      error: (err) => {
        console.error('Error al eliminar el usuario:', err);
      }
    });
  }

}



