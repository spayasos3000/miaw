import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import necesario para *ngIf
import { Camera, CameraResultType } from '@capacitor/camera';

@Component({
  selector: 'app-camara',
  standalone: true,
  imports: [CommonModule], // <-- aquí se añade CommonModule
  templateUrl: './camara.component.html',
  styleUrls: ['./camara.component.css']
})
export class CamaraComponent {
  imagen: string | null = null;

  async tomarFoto() {
    const foto = await Camera.getPhoto({
      quality: 90,
      resultType: CameraResultType.DataUrl
    });
    this.imagen = foto.dataUrl || null;
  }
}
