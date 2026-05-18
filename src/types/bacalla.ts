export type Bacalla = {
  id: string;
  nombre: string;
  tipo: string;
  raza: string;
  foto: string;
};

export type CreateBacallaInput = Omit<Bacalla, "id">;
