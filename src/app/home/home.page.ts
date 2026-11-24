import { Component, computed, inject, signal } from "@angular/core";
import { DatePipe } from "@angular/common";
import { RouterLink } from "@angular/router";
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonIcon,
  IonNote,
  IonGrid,
  IonRow,
  IonCol,
  IonProgressBar,
  IonFab,
  IonFabButton,
  LoadingController,
  IonRippleEffect,
} from "@ionic/angular";
import { addIcons } from "ionicons";
import {
  schoolOutline,
  albumsOutline,
  timeOutline,
  checkmarkCircleOutline,
  add,
  addCircleOutline,
  listOutline,
  libraryOutline,
} from "ionicons/icons";
import { ActividadesService } from "../services/actividades.service";
import { Actividad } from "../models/actividad";

@Component({
  selector: "app-home",
  templateUrl: "./home.page.html",
  styleUrls: ["./home.page.scss"],
  imports: [
    DatePipe,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonMenuButton,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonIcon,
    IonNote,
    IonGrid,
    IonRow,
    IonCol,
    IonProgressBar,
    IonFab,
    IonFabButton,
    IonRippleEffect,
  ],
})
export class HomePage {
  private servicio = inject(ActividadesService);
  private loadingCtrl = inject(LoadingController);

  fechaHoy = new Date();
  actividades = signal<Actividad[]>([]);
  saludo = signal("");

  // Indicadores calculados a partir de las actividades
  total = computed(() => this.actividades().length);
  completadas = computed(
    () => this.actividades().filter((a) => a.estado === "Completada").length,
  );
  pendientes = computed(() => this.total() - this.completadas());
  porcentaje = computed(() =>
    this.total() === 0
      ? 0
      : Math.round((this.completadas() / this.total()) * 100),
  );

  mensaje = computed(() =>
    this.pendientes() === 0
      ? "No tienes actividades pendientes. ¡Buen trabajo!"
      : `Tienes ${this.pendientes()} actividad(es) pendiente(s) por completar.`,
  );

  accesos = [
    {
      titulo: "Registrar",
      url: "/registro",
      icono: "add-circle-outline",
      color: "primary",
    },
    {
      titulo: "Consultar",
      url: "/consulta",
      icono: "list-outline",
      color: "tertiary",
    },
    {
      titulo: "Información",
      url: "/informacion",
      icono: "library-outline",
      color: "success",
    },
  ];

  constructor() {
    addIcons({
      schoolOutline,
      albumsOutline,
      timeOutline,
      checkmarkCircleOutline,
      add,
      addCircleOutline,
      listOutline,
      libraryOutline,
    });
  }

  // Se ejecuta cada vez que se entra a la página
  async ionViewWillEnter() {
    this.saludo.set(this.obtenerSaludo());

    const loading = await this.loadingCtrl.create({
      message: "Cargando actividades...",
      spinner: "crescent",
    });
    await loading.present();

    try {
      await new Promise((resolve) => setTimeout(resolve, 800)); // pausa breve para que se vea
      this.actividades.set(this.servicio.obtener());
    } finally {
      await loading.dismiss();
    }
  }

  private obtenerSaludo(): string {
    const hora = new Date().getHours();
    if (hora < 12) return "Buenos días";
    if (hora < 18) return "Buenas tardes";
    return "Buenas noches";
  }
}
