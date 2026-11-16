import { Component, inject, signal } from '@angular/core';
import { UserApi } from '../../../../core/services/user-api';
import { Router } from '@angular/router';
import { IRegisterParams } from '../../models/register-params';
import { email, form, maxLength, minLength, required, Field } from '@angular/forms/signals';

@Component({
  selector: 'app-register-user-form',
  imports: [Field],
  templateUrl: './register-user-form.html',
  styleUrl: './register-user-form.css',
})
export class RegisterUserForm {
  private readonly _userApi = inject(UserApi);
  private readonly _router = inject(Router);

  registerModel = signal<IRegisterParams>({
    name: '',
    email: '',
    password: '',
  });

  registerForm = form(this.registerModel, (fieldPath) => {
    required(fieldPath.name, { message: 'O nome é obrigatório.' });
    maxLength(fieldPath.name, 200, { message: 'O nome deve ter no máximo 200 caracteres.' });

    required(fieldPath.email, { message: 'O E-mail é obrigatório.' });
    email(fieldPath.email, { message: 'O E-mail está inválido.' });

    required(fieldPath.password, { message: 'A senha é obrigatória.' });
    minLength(fieldPath.password, 8, { message: 'A senha deve conter no mínimo 8 caracteres.' })
  });
}
