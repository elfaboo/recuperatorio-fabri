import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Mascota } from 'src/app/shared/clases/mascota';
import { MascotaService } from 'src/app/shared/services/mascota-service/mascota-service';

@Component({
  selector: 'app-listado',
  templateUrl: './listado.page.html',
  styleUrls: ['./listado.page.scss'],
  standalone: false
})
export class ListadoPage implements OnInit {

  public listadoMascotas: Mascota[] = [];

  constructor(
    private mascotaService: MascotaService,
    private router: Router
  ) {}

  async ngOnInit() {
    await this.cargarMascotas();
  }

  async ionViewWillEnter() {
    await this.cargarMascotas();
  }

  private async cargarMascotas() {
    this.listadoMascotas = await this.mascotaService.obtenerMascotas();
    console.log('Mascotas cargadas:', this.listadoMascotas);
  }

  // 👇 recibe la mascota completa
  irADetalle(mascota: Mascota) {
    if (!mascota.id) {
      console.warn('Mascota sin id, no puedo ir al detalle', mascota);
      return;
    }
    console.log('Navegando al detalle con id:', mascota.id);
    this.router.navigate(['/detalle', mascota.id]);
  }
}