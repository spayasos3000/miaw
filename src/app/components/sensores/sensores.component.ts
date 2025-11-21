import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SensorService } from '../../services/sensor.service';

@Component({
  selector: 'app-sensores',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sensores.component.html',
  styleUrls: ['./sensores.component.css']
})
export class SensoresComponent implements OnInit {
  acelerometro = { x: 0, y: 0, z: 0 };
  humedad = 0;
  luminosidad = 0;

  // 🔹 Propiedad agregada para el template
  mensaje: string = 'Sin detección';

  constructor(private sensorService: SensorService) {}

  ngOnInit(): void {
    this.inicializarSensores();
  }

  inicializarSensores(): void {
    // Simular valores de sensores (reemplaza con sensores reales)
    setInterval(() => {
      // Simular acelerómetro
      this.acelerometro = {
        x: Math.random() * 10,
        y: Math.random() * 10,
        z: Math.random() * 10
      };

      // Simular humedad (0-100%)
      this.humedad = Math.random() * 100;

      // Simular luminosidad (0-1000 lux)
      this.luminosidad = Math.random() * 1000;

      // Notificar al servicio sobre la luminosidad
      this.sensorService.notificarLuminosidad(this.luminosidad);
    }, 1000);
  }

  // 🔹 Método agregado para el template
  detectar(): void {
    this.mensaje = `Detección realizada. Luminosidad actual: ${this.luminosidad.toFixed(2)}`;
  }
}
