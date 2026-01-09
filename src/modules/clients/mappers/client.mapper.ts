import type { ClientResponse } from '../dto/client-response';
import { Cliente } from '../types/clientes';

export const mapClientResponseToCliente = (c: ClientResponse): Cliente => ({
  id: c.id,
  nombre: c.name,
  email: c.email,
  telefono: c.phone ?? '',
  region: c.region_id?.toString() ?? '',
  comuna: c.comuna_id?.toString() ?? '',
  ciudad: c.ciudad ?? 'No especificada',
});
