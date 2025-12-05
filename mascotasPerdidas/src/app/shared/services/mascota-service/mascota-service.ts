import { Injectable } from '@angular/core';
import { Mascota } from '../../clases/mascota';
import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
import { AuthService } from '../auth-service/auth.service';

@Injectable({
  providedIn: 'root'
})
export class MascotaService {

  private db: firebase.firestore.Firestore;

  constructor(private authService: AuthService) {
    this.db = this.authService.getFirestore();
  }

  async guardarMascota(mascota: Mascota): Promise<void> {
    const email = this.authService.getUserEmail();
    const docRef = this.db.collection('mascotas').doc();

    const dataAGuardar: any = {
      ...mascota,
      emailContacto: email ?? null,
      fecha: mascota.fecha || new Date().toISOString(),
      id: docRef.id
    };

    await docRef.set(dataAGuardar);
  }

  async obtenerMascotas(): Promise<Mascota[]> {
    const snapshot = await this.db.collection('mascotas').get();
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...(doc.data() as any)
    })) as Mascota[];
  }

  async obtenerMascotaPorId(id: string): Promise<Mascota | null> {
  try {
    const doc = await this.db.collection('mascotas').doc(id).get();

    console.log('Buscando mascota por id:', id, 'existe?', doc.exists);

    if (!doc.exists) {
      return null;
    }

    const data = doc.data() as any;
    return {
      id: doc.id,
      ...data
    } as Mascota;
  } catch (e) {
    console.error('Error al obtener mascota por id', e);
    return null;
  }
}
}