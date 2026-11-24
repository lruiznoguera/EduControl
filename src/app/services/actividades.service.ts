import { Injectable } from "@angular/core";
import { Actividad } from "../models/actividad";

@Injectable({ providedIn: "root" })
export class ActividadesService {
  // Clave con la que se guarda el arreglo en LocalStorage
  private readonly CLAVE = "actividades";

  // Asignaturas disponibles (Registro e Información académica)
  readonly asignaturas = [
    {
      nombre: "Desarrollo de Aplicaciones Móviles",
      docente: "Ing. Carlos Pérez",
      descripcion: "Construcción de apps móviles con Ionic y Angular.",
    },
    {
      nombre: "Bases de Datos",
      docente: "Ing. Laura Gómez",
      descripcion: "Modelado, SQL y diseño de bases de datos relacionales.",
    },
    {
      nombre: "Ingeniería de Software",
      docente: "Ing. Andrés Martínez",
      descripcion: "Metodologías, requisitos y ciclo de vida del software.",
    },
  ];

  // ===================== Operaciones de almacenamiento =====================

  /** Convertir objetos a JSON */
  private aJSON(actividades: Actividad[]): string {
    return JSON.stringify(actividades);
  }

  /** Convertir JSON a objetos */
  private desdeJSON(texto: string | null): Actividad[] {
    if (!texto) return [];
    try {
      const datos = JSON.parse(texto);
      return Array.isArray(datos) ? datos : [];
    } catch {
      console.error("Los datos de LocalStorage no son un JSON válido");
      return [];
    }
  }

  /** Guardar actividades */
  guardar(actividades: Actividad[]): void {
    localStorage.setItem(this.CLAVE, this.aJSON(actividades));
  }

  /** Recuperar actividades */
  obtener(): Actividad[] {
    return this.desdeJSON(localStorage.getItem(this.CLAVE));
  }

  // ======== Operaciones sobre el arreglo recuperado (y luego se guarda) ========

  obtenerPorId(id: number): Actividad | undefined {
    return this.obtener().find((a) => a.id === id);
  }

  agregar(datos: Omit<Actividad, "id" | "estado">): Actividad {
    const actividades = this.obtener(); // 1. recuperar
    const nueva: Actividad = {
      ...datos,
      id: Date.now(), // identificador único
      estado: "Pendiente", // estado inicial
    };
    actividades.push(nueva); // 2. modificar el arreglo
    this.guardar(actividades); // 3. guardar el arreglo actualizado
    return nueva;
  }

  actualizar(actividad: Actividad): void {
    const actividades = this.obtener().map((a) =>
      a.id === actividad.id ? actividad : a,
    );
    this.guardar(actividades);
  }

  completar(id: number): void {
    const actividades = this.obtener().map((a) =>
      a.id === id ? { ...a, estado: "Completada" } : a,
    );
    this.guardar(actividades);
  }

  eliminar(id: number): void {
    const actividades = this.obtener().filter((a) => a.id !== id);
    this.guardar(actividades);
  }
}
