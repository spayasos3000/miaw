import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GpsComponent } from './components/gps/gps.component';
import { SensoresComponent } from './components/sensores/sensores.component';
import { CamaraComponent } from './components/camara/camara.component';
import { SensorService } from './services/sensor.service';
import { Torch } from '@capawesome/capacitor-torch';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, GpsComponent, SensoresComponent, CamaraComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  vista: string = 'gps';
  mostrarEureka: boolean = false;
  audio: HTMLAudioElement | null = null;
  linternaActivada: boolean = false;

  constructor(private sensorService: SensorService) {
    this.audio = new Audio('assets/audio/cancion.mp3');
  }

  ngOnInit() {
    this.sensorService.bajaLuminosidad$.subscribe(async (esBaja: boolean) => {
      if (esBaja && !this.linternaActivada) {
        await this.activarLinterna();
        this.mostrarEureka = true;
        this.reproducirAudio();
      } else if (!esBaja && this.linternaActivada) {
        await this.desactivarLinterna();
        this.mostrarEureka = false;
        this.pararAudio();
      }
    });
  }

  cambiarVista(v: string): void {
    this.vista = v;
  }

  // 🔹 Método agregado para que el template funcione
  toggleTorch(): void {
    if (this.linternaActivada) {
      this.desactivarLinterna();
    } else {
      this.activarLinterna();
    }
  }

  async activarLinterna(): Promise<void> {
    try {
      const available = await Torch.isAvailable();
      if (available.available) {
        await Torch.enable();
        this.linternaActivada = true;
        console.log('Linterna activada');
      } else {
        console.log('Linterna no disponible en este dispositivo');
      }
    } catch (error) {
      console.error('Error al activar la linterna:', error);
    }
  }

  async desactivarLinterna(): Promise<void> {
    try {
      await Torch.disable();
      this.linternaActivada = false;
      console.log('Linterna desactivada');
    } catch (error) {
      console.error('Error al desactivar la linterna:', error);
    }
  }

  reproducirAudio(): void {
    if (this.audio) {
      this.audio.play().catch(err => console.error('Error al reproducir audio:', err));
    }
  }

  pararAudio(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
  }
}
