export interface Actividad {
  id: number;
  nombre: string;
  descripcion: string;
  asignatura: string;
  tipo: string;
  prioritaria: boolean;
  recursos: string[];
  estado: string; // 'Pendiente' | 'Completada'
}
