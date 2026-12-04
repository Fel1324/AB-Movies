import { Component, computed, inject, signal } from '@angular/core';
import { UserApi } from '../../../../core/services/user-api';
import { IRegisterParams } from '../../models/register-params';
import { email, form, maxLength, minLength, required, Field } from '@angular/forms/signals';
import { confirmPassword } from '../../validators/confirm-password';
import { rxResource } from '@angular/core/rxjs-interop';
import { setErrorMessage } from '../../../../shared/utils/set-error-message';
import { tap } from 'rxjs';
import { Router } from '@angular/router';
import { UserInfosStore } from '../../../../core/services/user-infos-store';

@Component({
  selector: 'app-register-user-form',
  imports: [Field],
  templateUrl: './register-user-form.html',
  styleUrl: './register-user-form.css',
})
export class RegisterUserForm {
  private readonly _userApi = inject(UserApi);
  private readonly _userInfosStore = inject(UserInfosStore);
  private readonly _router = inject(Router);

  registerModel = signal<IRegisterParams>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  registerForm = form(this.registerModel, (fieldPath) => {
    required(fieldPath.name, { message: 'O nome é obrigatório.' });
    maxLength(fieldPath.name, 100);

    required(fieldPath.email, { message: 'O E-mail é obrigatório.' });
    email(fieldPath.email, { message: 'O E-mail está inválido.' });

    required(fieldPath.password, { message: 'A senha é obrigatória.' });
    minLength(fieldPath.password, 8, { message: 'A senha deve conter no mínimo 8 caracteres.' });

    confirmPassword(fieldPath.confirmPassword, fieldPath.password);
  });

  registerParams = signal<IRegisterParams | undefined>(undefined);

  registerResource = rxResource({
    params: () => this.registerParams(),
    stream: ({ params }) =>
      this._userApi
        .register(params.name, params.email, params.password)
        .pipe(
          tap((user) => this._userInfosStore.setUserEmail(user.email)),
          tap(() => this._router.navigate(['/auth']))
        )
  })

  registerError = computed(() => setErrorMessage(this.registerResource.error()));

  successMessage = computed(() => {
    const SUCCESS_REGISTRATION = this.registerResource.hasValue();
    return SUCCESS_REGISTRATION ? 'Usuário cadastrado com sucesso!' : undefined;
  });

  register() {
    const userInfos = this.registerForm().value();
    this.registerParams.set(userInfos);
  }
}
