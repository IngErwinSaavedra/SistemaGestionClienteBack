export interface RegionDpa {
  codigo: string;
  nombre: string;
  lat?: string; // Opcional para evitar errores de tipado
  lng?: string;
}

export interface ProvinciaDpa {
  codigo: string;
  nombre: string;
  lat?: string;
  lng?: string;
}

export interface ComunaDpa {
  codigo: string;
  nombre: string;
  lat?: string;
  lng?: string;
}

export interface CiudadDpa {
  codigo: string;
  nombre: string;
  lat?: string;
  lng?: string;
}
