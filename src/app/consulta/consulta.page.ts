import { Component, computed, inject, signal } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonMenuButton,
  IonContent,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonList,
  IonItem,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonIcon,
  IonBadge,
  IonButton,
  IonSkeletonText,
  IonModal,
  AlertController,
  ToastController,
  IonFab,
  IonFabButton,
} from "@ionic/angular";
import { addIcons } from "ionicons";
import {
  checkmarkCircleOutline,
  createOutline,
  trashOutline,
  eyeOutline,
  flag,
  fileTrayOutline,
  add,
} from "ionicons/icons";
import { ActividadesService } from "../services/actividades.service";
import { Actividad } from "../models/actividad";

type Filtro = "todas" | "pendientes" | "completadas";

@Component({
  selector: "app-consulta",
  templateUrl: "./consulta.page.html",
  styleUrls: ["./consulta.page.scss"],
  imports: [
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonMenuButton,
    IonContent,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonList,
    IonItem,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
    IonIcon,
    IonBadge,
    IonButton,
    IonSkeletonText,
    IonModal,
    IonFab,
    IonFabButton,
  ],
})
export class ConsultaPage {
  private servicio = inject(ActividadesService);
  private router = inject(Router);
  private alertCtrl = inject(AlertController);
  private toastCtrl = inject(ToastController);

  actividades = signal<Actividad[]>([]);
  cargando = signal(true);
  busqueda = signal("");
  filtro = signal<Filtro>("todas");
  seleccionada = signal<Actividad | null>(null);

  // Búsqueda por nombre + filtro del segmento
  filtradas = computed(() => {
    const texto = this.busqueda().toLowerCase().trim();
    const filtro = this.filtro();
    return this.actividades().filter((a) => {
      const coincideNombre = a.nombre.toLowerCase().includes(texto);
      const coincideEstado =
        filtro === "todas" ||
        (filtro === "pendientes" && a.estado === "Pendiente") ||
        (filtro === "completadas" && a.estado === "Completada");
      return coincideNombre && coincideEstado;
    });
  });

  constructor() {
    addIcons({
      checkmarkCircleOutline,
      createOutline,
      trashOutline,
      eyeOutline,
      flag,
      fileTrayOutline,
      add,
    });
  }

  // Consultar: recupera desde LocalStorage cada vez que se entra
  async ionViewWillEnter() {
    this.cargando.set(true);
    await new Promise((resolve) => setTimeout(resolve, 800)); // para que se vea el skeleton
    this.recargar();
    this.cargando.set(false);
  }

  private recargar() {
    this.actividades.set(this.servicio.obtener());
  }

  verDetalle(a: Actividad) {
    this.seleccionada.set(a);
  }

  cerrarDetalle() {
    this.seleccionada.set(null);
  }

  async completar(a: Actividad, sliding?: IonItemSliding) {
    await sliding?.close();
    this.servicio.completar(a.id);
    this.recargar();

    // Si el modal está abierto, refleja el nuevo estado
    if (this.seleccionada()?.id === a.id) {
      this.seleccionada.set(this.servicio.obtenerPorId(a.id) ?? null);
    }
    await this.mostrarToast(`"${a.nombre}" marcada como completada`);
  }

  async editar(a: Actividad, sliding: IonItemSliding) {
    await sliding.close();
    this.router.navigate(["/registro", a.id]);
  }

  async eliminar(a: Actividad, sliding: IonItemSliding) {
    await sliding.close();
    const alert = await this.alertCtrl.create({
      header: "Eliminar actividad",
      message: `¿Seguro que deseas eliminar "${a.nombre}"? Esta acción no se puede deshacer.`,
      buttons: [
        { text: "Cancelar", role: "cancel" },
        {
          text: "Eliminar",
          role: "destructive",
          handler: () => {
            this.servicio.eliminar(a.id);
            this.recargar();
            this.mostrarToast("Actividad eliminada", "danger");
          },
        },
      ],
    });
    await alert.present();
  }

  private async mostrarToast(mensaje: string, color = "success") {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 2000,
      position: "bottom",
      color,
    });
    await toast.present();
  }
}
