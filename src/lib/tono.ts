import type { CapaId } from '@/config/togaf';

type Tono = {
  texto: string;
  fondo: string;
  borde: string;
  punto: string;
  hex: string;
  hexFondo: string;
};

export const tonos: Record<CapaId, Tono> = {
  estrategia: {
    texto: 'text-estrategia',
    fondo: 'bg-estrategia-soft',
    borde: 'border-estrategia',
    punto: 'bg-estrategia',
    hex: '#b8831f',
    hexFondo: '#fbf1dd',
  },
  negocio: {
    texto: 'text-negocio',
    fondo: 'bg-negocio-soft',
    borde: 'border-negocio',
    punto: 'bg-negocio',
    hex: '#087e8b',
    hexFondo: '#e3f2f3',
  },
  informacion: {
    texto: 'text-informacion',
    fondo: 'bg-informacion-soft',
    borde: 'border-informacion',
    punto: 'bg-informacion',
    hex: '#2f6f9f',
    hexFondo: '#e5eef6',
  },
  aplicaciones: {
    texto: 'text-aplicaciones',
    fondo: 'bg-aplicaciones-soft',
    borde: 'border-aplicaciones',
    punto: 'bg-aplicaciones',
    hex: '#5560ad',
    hexFondo: '#ebecf8',
  },
  tecnologia: {
    texto: 'text-tecnologia',
    fondo: 'bg-tecnologia-soft',
    borde: 'border-tecnologia',
    punto: 'bg-tecnologia',
    hex: '#102b46',
    hexFondo: '#e4e8ed',
  },
  transformacion: {
    texto: 'text-transformacion',
    fondo: 'bg-transformacion-soft',
    borde: 'border-transformacion',
    punto: 'bg-transformacion',
    hex: '#a85b2b',
    hexFondo: '#f7eadf',
  },
  roadmap: {
    texto: 'text-teal-700',
    fondo: 'bg-teal-50',
    borde: 'border-teal',
    punto: 'bg-teal',
    hex: '#087e8b',
    hexFondo: '#edf6f7',
  },
  trazabilidad: {
    texto: 'text-gold-100',
    fondo: 'bg-gold-50',
    borde: 'border-gold',
    punto: 'bg-gold',
    hex: '#b8831f',
    hexFondo: '#fdf5e5',
  },
};

export const tono = (id: CapaId): Tono => tonos[id];
