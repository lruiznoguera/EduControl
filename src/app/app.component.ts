import { Component } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import {
  IonApp,
  IonSplitPane,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonMenuToggle,
  IonItem,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonRouterLink,
} from "@ionic/angular";
import { addIcons } from "ionicons";
import {
  homeOutline,
  addCircleOutline,
  listOutline,
  schoolOutline,
} from "ionicons/icons";

@Component({
  selector: "app-root",
  templateUrl: "app.component.html",
  styleUrls: ["app.component.scss"],
  imports: [
    RouterLink,
    RouterLinkActive,
    IonRouterLink,
    IonApp,
    IonSplitPane,
    IonMenu,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonMenuToggle,
    IonItem,
    IonIcon,
    IonLabel,
    IonRouterOutlet,
  ],
})
export class AppComponent {
  paginas = [
    { titulo: "Inicio", url: "/home", icono: "home-outline" },
    {
      titulo: "Registrar actividad",
      url: "/registro",
      icono: "add-circle-outline",
    },
    {
      titulo: "Consultar actividades",
      url: "/consulta",
      icono: "list-outline",
    },
    {
      titulo: "Información académica",
      url: "/informacion",
      icono: "school-outline",
    },
  ];

  constructor() {
    addIcons({ homeOutline, addCircleOutline, listOutline, schoolOutline });
  }
}
