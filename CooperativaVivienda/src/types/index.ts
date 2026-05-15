export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinDate: string;
  status: 'Activo' | 'Inactivo' | 'Suspendido';
}

export interface Unit {
  id: string;
  number: string;
  floor: number;
  area: number;
  owner: string;
  status: 'Disponible' | 'Ocupado' | 'Mantenimiento';
}

export interface Contribution {
  id: string;
  memberId: string;
  month: string;
  amount: number;
  status: 'Pagado' | 'Pendiente' | 'Vencido';
  dueDate: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  budget: number;
  status: 'Planeado' | 'En Progreso' | 'Completado' | 'Cancelado';
  progress: number;
  startDate: string;
  endDate: string;
}
