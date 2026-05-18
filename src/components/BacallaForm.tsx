"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";
import { createVarietat } from "@/services/bacalla.service";
import { CreateBacallaInput } from "@/types/bacalla";

const initialFormData: CreateBacallaInput = {
  nombre: "",
  tipo: "",
  raza: "",
  foto: "",
};

type FeedbackState =
  | { kind: "idle"; message: "" }
  | { kind: "loading"; message: string }
  | { kind: "error"; message: string }
  | { kind: "success"; message: string; id: string };

export default function BacallaForm() {
  const [formData, setFormData] = useState<CreateBacallaInput>(initialFormData);
  const [feedback, setFeedback] = useState<FeedbackState>({
    kind: "idle",
    message: "",
  });

  function onFieldChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setFeedback({
      kind: "loading",
      message: "Enviant nova entrada...",
    });

    try {
      const created = await createVarietat({
        nombre: formData.nombre.trim(),
        tipo: formData.tipo.trim(),
        raza: formData.raza.trim(),
        foto: formData.foto.trim(),
      });

      setFormData(initialFormData);
      setFeedback({
        kind: "success",
        message: `Entrada creada correctament amb id ${created.id}.`,
        id: created.id,
      });
    } catch (error) {
      setFeedback({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "No s'ha pogut crear la nova entrada.",
      });
    }
  }

  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <div className="form-row">
        <label htmlFor="nombre">Nom de la mascota</label>
        <input
          id="nombre"
          name="nombre"
          value={formData.nombre}
          onChange={onFieldChange}
          placeholder="Exemple: Bacalla esqueixat"
          required
        />
      </div>

      <div className="form-row">
        <label htmlFor="tipo">Tipo de la mascota</label>
        <input
          id="tipo"
          name="tipo"
          value={formData.tipo}
          onChange={onFieldChange}
          placeholder="Exemple: Islandia"
          required
        />
      </div>

      <div className="form-row">
        <label htmlFor="raza">raza de la mascota</label>
        <input
          id="raza"
          name="raza"
          value={formData.raza}
          onChange={onFieldChange}
          placeholder="Exemple: Salat"
          required
        />
      </div>

      <div className="form-row">
        <label htmlFor="foto">Imagen de la mascota</label>
        <textarea
          id="foto"
          name="foto"
          value={formData.foto}
          onChange={onFieldChange}
          placeholder="Explica la varietat en una o dues frases"
          required
        />
      </div>

      <button
        type="submit"
        className="button-primary"
        disabled={feedback.kind === "loading"}
      >
        {feedback.kind === "loading" ? "Enviant..." : "Crear entrada"}
      </button>

      {feedback.kind === "error" ? (
        <p className="feedback error">{feedback.message}</p>
      ) : null}

      {feedback.kind === "success" ? (
        <p className="feedback success">
          {feedback.message}{" "}
          <Link href={`/bacalla/${feedback.id}`}>Veure detall</Link>
        </p>
      ) : null}
    </form>
  );
}
