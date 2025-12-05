import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Mascota } from 'src/app/shared/clases/mascota';
import { MascotaService } from 'src/app/shared/services/mascota-service/mascota-service';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.page.html',
  styleUrls: ['./detalle.page.scss'],
  standalone: false
})
export class DetallePage implements OnInit {

  mascota: Mascota | null = null;
  cargando: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private mascotaService: MascotaService
  ) {}

  async ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id');
  console.log('ID recibido en detalle:', id);

  if (id) {
    this.mascota = await this.mascotaService.obtenerMascotaPorId(id);
    console.log('Mascota encontrada en detalle:', this.mascota);
  }

  this.cargando = false;
}
}