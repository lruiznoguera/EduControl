import { Component, computed, inject, signal } from "@angular/core";
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonMenuButton,
  IonContent,
  IonAccordionGroup,
  IonAccordion,
  IonItem,
  IonLabel,
  IonList,
  IonIcon,
  IonBadge,
} from "@ionic/angular";
import { addIcons } from "ionicons";
import {
  bookOutline,
  schoolOutline,
  personOutline,
  documentTextOutline,
  albumsOutline,
  timeOutline,
  checkmarkCircleOutline,
} from "ionicons/icons";
import { ActividadesService } from "../services/actividades.service";
import { Actividad } from "../models/actividad";

@Component({
  selector: "app-informacion",
  templateUrl: "./informacion.page.html",
  styleUrls: ["./informacion.page.scss"],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonMenuButton,
    IonContent,
    IonAccordionGroup,
    IonAccordion,
    IonItem,
    IonLabel,
    IonList,
    IonIcon,
    IonBadge,
  ],
})
export class InformacionPage {
  private servicio = inject(ActividadesService);

  actividades = signal<Actividad[]>([]);

  // Une cada asignatura con el conteo de sus actividades
  resumen = computed(() =>
    this.servicio.asignaturas.map((asig) => {
      const deLaAsignatura = this.actividades().filter(
        (a) => a.asignatura === asig.nombre,
      );
      const completadas = deLaAsignatura.filter(
        (a) => a.estado === "Completada",
      ).length;
      return {
        ...asig,
        total: deLaAsignatura.length,
        completadas,
        pendientes: deLaAsignatura.length - completadas,
      };
    }),
  );

  constructor() {
    addIcons({
      bookOutline,
      schoolOutline,
      personOutline,
      documentTextOutline,
      albumsOutline,
      timeOutline,
      checkmarkCircleOutline,
    });
  }

  // Recalcula cada vez que se entra a la página
  ionViewWillEnter() {
    this.actividades.set(this.servicio.obtener());
  }
}
