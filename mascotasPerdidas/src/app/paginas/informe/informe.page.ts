import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { NavController, ToastController } from '@ionic/angular';
import { Mascota } from 'src/app/shared/clases/mascota';
import { MascotaService } from 'src/app/shared/services/mascota-service/mascota-service';

@Component({
  selector: 'app-informe',
  templateUrl: './informe.page.html',
  styleUrls: ['./informe.page.scss'],
  standalone: false,
})
export class InformePage implements OnInit {

  mascotaForm!:FormGroup;
  mostrarFormulario: boolean = false;

  constructor(private fb:FormBuilder,
    private mascotaService:MascotaService,
    private toast: ToastController,
    private nav: NavController
  ) { }

  ngOnInit() {
    this.mascotaForm = this.fb.group({
      nombre: ['',Validators.required],
      descripcion: [''],
      ciudad: ['',Validators.required],
      imagen: ['',Validators.required],
      emailContacto: ['', Validators.email],   // opcional pero debe ser un email válido si se completa
      tipo: ['',Validators.required],
      estado: [false],
      fecha: [new Date().toISOString(), Validators.required]
    });
  }

  cambioEstado(value:string){
    this.mascotaForm.patchValue({tipo : value});
    value == 'Encontrada' ?  this.mascotaForm.patchValue({nombre : 'N/N'}) : null;
    this.mostrarFormulario = true;
  }

  mostrarEstados(){
    this.mostrarFormulario = false;
  }

  async seleccionarImagen(){
    const imagen = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Base64,
      source: CameraSource.Photos,
    });

    this.mascotaForm.patchValue({
      imagen: 'data:image/jpeg;base64,' + imagen.base64String
    })
  }

  async guardarMascota() {
  if (this.mascotaForm.valid) {
    const mascota: Mascota = this.mascotaForm.value;

    // 👇 Esperamos a que se guarde en Firebase
    await this.mascotaService.guardarMascota(mascota);

    const toast = await this.toast.create({
      message: 'Mascota guardada con éxito',
      duration: 3000,
      color: 'success',
      position: 'bottom'
    });
    await toast.present();

    setTimeout(() => {
      this.mascotaForm.reset();
      this.nav.navigateForward('/home');
    }, 3000);
  }
}
  

}

