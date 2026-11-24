import { Component, OnInit, inject, signal } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonContent,
  IonInput,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonItem,
  IonToggle,
  IonList,
  IonListHeader,
  IonLabel,
  IonCheckbox,
  IonButton,
  IonIcon,
  AlertController,
  ToastController,
  NavController,
} from "@ionic/angular";
import { addIcons } from "ionicons";
import { saveOutline } from "ionicons/icons";
import { ActividadesService } from "../services/actividades.service";
import { Actividad } from "../models/actividad";

@Component({
  selector: "app-registro",
  templateUrl: "./registro.page.html",
  styleUrls: ["./registro.page.scss"],
  imports: [
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonContent,
    IonInput,
    IonTextarea,
    IonSelect,
    IonSelectOption,
    IonItem,
    IonToggle,
    IonList,
    IonListHeader,
    IonLabel,
    IonCheckbox,
    IonButton,
    IonIcon,
  ],
})
export class RegistroPage implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private navCtrl = inject(NavController);
  private servicio = inject(ActividadesService);
  private alertCtrl = inject(AlertController);
  private toastCtrl = inject(ToastController);

  asignaturas = this.servicio.asignaturas;
  editando = signal<Actividad | null>(null);

  form = this.fb.nonNullable.group({
    nombre: ["", Validators.required],
    descripcion: [""],
    asignatura: ["", Validators.required],
    tipo: ["", Validators.required],
    prioritaria: [false],
    recursos: this.fb.nonNullable.group({
      internet: [false],
      computador: [false],
      biblioteca: [false],
    }),
  });

  constructor() {
    addIcons({ saveOutline });
  }

  ngOnInit() {
    // Si la ruta trae un id, estamos editando
    const id = this.route.snapshot.paramMap.get("id");
    if (!id) return;

    const actividad = this.servicio.obtenerPorId(Number(id));
    if (!actividad) return;

    this.editando.set(actividad);
    this.form.patchValue({
      nombre: actividad.nombre,
      descripcion: actividad.descripcion,
      asignatura: actividad.asignatura,
      tipo: actividad.tipo,
      prioritaria: actividad.prioritaria,
      recursos: {
        internet: actividad.recursos.includes("internet"),
        computador: actividad.recursos.includes("computador"),
        biblioteca: actividad.recursos.includes("biblioteca"),
      },
    });
  }

  async guardar() {
    const faltantes = this.camposFaltantes();
    if (faltantes.length > 0) {
      this.form.markAllAsTouched();
      await this.mostrarError(faltantes);
      return;
    }

    const v = this.form.getRawValue();
    const datos = {
      nombre: v.nombre.trim(),
      descripcion: v.descripcion.trim(),
      asignatura: v.asignatura,
      tipo: v.tipo,
      prioritaria: v.prioritaria,
      recursos: Object.entries(v.recursos)
        .filter(([, seleccionado]) => seleccionado)
        .map(([nombre]) => nombre),
    };

    const original = this.editando();
    if (original) {
      // Modificar: conserva id y estado
      this.servicio.actualizar({ ...original, ...datos });
      await this.mostrarToast("Actividad actualizada correctamente");
      this.navCtrl.back();
    } else {
      // Registrar nueva
      this.servicio.agregar(datos);
      await this.mostrarToast("Actividad registrada correctamente");
      this.form.reset();
    }
  }

  private camposFaltantes(): string[] {
    const v = this.form.getRawValue();
    const faltantes: string[] = [];
    if (!v.nombre.trim()) faltantes.push("Nombre de la actividad");
    if (!v.asignatura) faltantes.push("Asignatura");
    if (!v.tipo) faltantes.push("Tipo de actividad");
    return faltantes;
  }

  private async mostrarError(faltantes: string[]) {
    const alert = await this.alertCtrl.create({
      header: "Datos incompletos",
      message: `Debes diligenciar: ${faltantes.join(", ")}.`,
      buttons: ["Aceptar"],
    });
    await alert.present();
  }

  private async mostrarToast(mensaje: string) {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 2000,
      position: "bottom",
      color: "success",
    });
    await toast.present();
  }
}
