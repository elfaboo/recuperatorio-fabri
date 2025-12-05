import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth-service/auth.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.page.html',
  styleUrls: ['./auth.page.scss'],
  standalone: false
})
export class AuthPage implements OnInit {

  modoLogin: boolean = true;
  email: string = '';
  password: string = '';
  nombre: string = '';     // 👈 nuevo
  errorMsg: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit() { }

  cambiarModo() {
    this.modoLogin = !this.modoLogin;
    this.errorMsg = '';
  }

  async onSubmit() {
    this.errorMsg = '';

    if (!this.email || !this.password || (!this.modoLogin && !this.nombre)) {
      this.errorMsg = 'Complete todos los campos.';
      return;
    }

    try {
      if (this.modoLogin) {
        await this.authService.login(this.email, this.password);
      } else {
        // 👇 pasamos el nombre al servicio
        await this.authService.register(this.email, this.password, this.nombre);
      }

      this.router.navigateByUrl('/home', { replaceUrl: true });

    } catch (err: any) {
      console.error(err);
      this.errorMsg = err?.message || 'Ocurrió un error al autenticarse.';
    }
  }
}