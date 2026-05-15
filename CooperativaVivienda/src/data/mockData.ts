import { Member, Unit, Contribution, Project } from '../types';

export const MEMBERS: Member[] = [
  { id: '1', name: 'Juan García', email: 'juan@email.com', phone: '3001234567', joinDate: '2020-03-15', status: 'Activo' },
  { id: '2', name: 'María López', email: 'maria@email.com', phone: '3019876543', joinDate: '2019-08-22', status: 'Activo' },
  { id: '3', name: 'Carlos Martínez', email: 'carlos@email.com', phone: '3105555555', joinDate: '2021-01-10', status: 'Activo' },
  { id: '4', name: 'Ana Rodríguez', email: 'ana@email.com', phone: '3215551234', joinDate: '2020-06-30', status: 'Activo' },
  { id: '5', name: 'Diego Pérez', email: 'diego@email.com', phone: '3007778888', joinDate: '2022-02-14', status: 'Inactivo' },
];

export const UNITS: Unit[] = [
  { id: '1', number: '101', floor: 1, area: 85, owner: 'Juan García', status: 'Ocupado' },
  { id: '2', number: '102', floor: 1, area: 95, owner: 'María López', status: 'Ocupado' },
  { id: '3', number: '201', floor: 2, area: 85, owner: 'Carlos Martínez', status: 'Ocupado' },
  { id: '4', number: '202', floor: 2, area: 110, owner: 'Ana Rodríguez', status: 'Ocupado' },
  { id: '5', number: '301', floor: 3, area: 85, owner: 'Disponible', status: 'Disponible' },
  { id: '6', number: '302', floor: 3, area: 95, owner: 'En reparación', status: 'Mantenimiento' },
];

export const CONTRIBUTIONS: Contribution[] = [
  { id: '1', memberId: '1', month: 'Mayo 2024', amount: 450000, status: 'Pagado', dueDate: '2024-05-05' },
  { id: '2', memberId: '2', month: 'Mayo 2024', amount: 450000, status: 'Pagado', dueDate: '2024-05-05' },
  { id: '3', memberId: '3', month: 'Mayo 2024', amount: 520000, status: 'Pendiente', dueDate: '2024-05-05' },
  { id: '4', memberId: '4', month: 'Mayo 2024', amount: 550000, status: 'Pagado', dueDate: '2024-05-05' },
  { id: '5', memberId: '1', month: 'Junio 2024', amount: 450000, status: 'Pendiente', dueDate: '2024-06-05' },
  { id: '6', memberId: '2', month: 'Junio 2024', amount: 450000, status: 'Vencido', dueDate: '2024-06-05' },
  { id: '7', memberId: '3', month: 'Abril 2024', amount: 520000, status: 'Vencido', dueDate: '2024-04-05' },
];

export const PROJECTS: Project[] = [
  { id: '1', name: 'Reparación Techumbre', description: 'Arreglo de goteras en sector norte', budget: 5000000, status: 'En Progreso', progress: 65, startDate: '2024-04-01', endDate: '2024-06-30' },
  { id: '2', name: 'Pintura Fachada', description: 'Repintado completo de edificio', budget: 8000000, status: 'Planeado', progress: 0, startDate: '2024-07-01', endDate: '2024-09-30' },
  { id: '3', name: 'Arreglo Escaleras', description: 'Rehabilitación de escaleras comunes', budget: 3500000, status: 'Completado', progress: 100, startDate: '2024-01-15', endDate: '2024-03-20' },
  { id: '4', name: 'Iluminación LED', description: 'Instalación de luces eficientes en zonas comunes', budget: 2000000, status: 'En Progreso', progress: 45, startDate: '2024-05-01', endDate: '2024-07-15' },
];
