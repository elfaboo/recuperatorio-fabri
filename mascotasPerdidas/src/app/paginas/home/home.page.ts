import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth-service/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit {

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    const isLoggedIn = this.authService.isLoggedIn();
    if (!isLoggedIn) {
    this.router.navigateByUrl('/auth');
   }}

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  // 👇 para mostrar en el header
  get userName(): string | null {
    return this.authService.getUserName();
  }

  get userEmail(): string | null {
    return this.authService.getUserEmail();
  }

  async onLoginLogout() {
    if (this.isLoggedIn) {
      await this.authService.logout();
      this.router.navigateByUrl('/home', { replaceUrl: true });
    } else {
      this.router.navigateByUrl('/auth');
    }
  }

  // 👇 nuevo: ir al listado solo si está logueado
  irABuscar() {
    if (this.isLoggedIn) {
      this.router.navigate(['/listado']);
    } else {
      this.router.navigate(['/auth']);
    }
  }

  // 👇 nuevo: ir a informar solo si está logueado
  irAInformar() {
    if (this.isLoggedIn) {
      this.router.navigate(['/informe']);
    } else {
      this.router.navigate(['/auth']);
    }
  }
}