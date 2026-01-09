export interface ClientResponse {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  region_id: number | null;
  comuna_id: number | null;
  ciudad: string | null;
}
