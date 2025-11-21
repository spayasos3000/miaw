import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import necesario para *ngIf

@Component({
  selector: 'app-gps',
  standalone: true,
  imports: [CommonModule], // <-- necesario para *ngIf
  templateUrl: './gps.component.html',
  styleUrls: ['./gps.component.css']
})
export class GpsComponent {
  lat: number | null = null;
  lon: number | null = null;

  obtenerUbicacion() {
    navigator.geolocation.getCurrentPosition(pos => {
      this.lat = pos.coords.latitude;
      this.lon = pos.coords.longitude;
    }, err => {
      console.error('Error al obtener ubicación:', err);
    });
  }
}
