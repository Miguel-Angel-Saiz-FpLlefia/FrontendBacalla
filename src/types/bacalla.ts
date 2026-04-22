export type Bacalla = {
  id: string;
  nom: string;
  origen: string;
  tipus: string;
  descripcio: string;
};

export type CreateBacallaInput = Omit<Bacalla, "id">;
