import { Routes } from "@angular/router";

export const routes: Routes = [
  { path: "", redirectTo: "home", pathMatch: "full" },
  {
    path: "home",
    loadComponent: () => import("./home/home.page").then((m) => m.HomePage),
  },
  {
    path: "registro",
    loadComponent: () =>
      import("./registro/registro.page").then((m) => m.RegistroPage),
  },
  {
    path: "registro/:id",
    loadComponent: () =>
      import("./registro/registro.page").then((m) => m.RegistroPage),
  },
  {
    path: "consulta",
    loadComponent: () =>
      import("./consulta/consulta.page").then((m) => m.ConsultaPage),
  },
  {
    path: "informacion",
    loadComponent: () =>
      import("./informacion/informacion.page").then((m) => m.InformacionPage),
  },
  { path: "**", redirectTo: "home" },
];
