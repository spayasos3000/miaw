import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SensorService {
  private bajaLuminosidadSubject = new BehaviorSubject<boolean>(false);
  public bajaLuminosidad$: Observable<boolean> = this.bajaLuminosidadSubject.asObservable();

  private UMBRAL_LUMINOSIDAD = 50; // Ajusta este valor según necesites

  constructor() { }

  notificarLuminosidad(valor: number): void {
    const esBaja = valor < this.UMBRAL_LUMINOSIDAD;
    this.bajaLuminosidadSubject.next(esBaja);
  }

  setUmbralLuminosidad(umbral: number): void {
    this.UMBRAL_LUMINOSIDAD = umbral;
  }

  getUmbralLuminosidad(): number {
    return this.UMBRAL_LUMINOSIDAD;
  }
}