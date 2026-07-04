import {
  Component,
  NO_ERRORS_SCHEMA
} from '@angular/core';

import {
  NativeScriptFormsModule,
  RouterExtensions
} from '@nativescript/angular';

import { ApiService } from '~/services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    NativeScriptFormsModule
  ],
  schemas: [
    NO_ERRORS_SCHEMA
  ],
  templateUrl:
    './login.component.html'
})
export class LoginComponent {

  email = '';
  password = '';
  loading = false;

  constructor(
    private api: ApiService,
    private router: RouterExtensions
  ) {}

  async login() {

    if (
      !this.email ||
      !this.password
    ) {
      alert(
        'Veuillez remplir tous les champs.'
      );
      return;
    }

    this.loading = true;

    try {

      await this.api.login(
        this.email,
        this.password
      );

      alert(
        'Connexion réussie'
      );

      await this.router.navigate(
        ['/books'],
        {
          clearHistory: true
        }
      );

    } catch (error: any) {

      console.log(error);

      alert(
        error?.message ||
        'Courriel ou mot de passe invalide.'
      );

    } finally {

      this.loading = false;
    }
  }
}