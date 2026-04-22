"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";
import { createVarietat } from "@/services/bacalla.service";
import { CreateBacallaInput } from "@/types/bacalla";

const initialFormData: CreateBacallaInput = {
  nom: "",
  origen: "",
  tipus: "",
  descripcio: "",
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
        nom: formData.nom.trim(),
        origen: formData.origen.trim(),
        tipus: formData.tipus.trim(),
        descripcio: formData.descripcio.trim(),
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
        <label htmlFor="nom">Nom de la varietat</label>
        <input
          id="nom"
          name="nom"
          value={formData.nom}
          onChange={onFieldChange}
          placeholder="Exemple: Bacalla esqueixat"
          required
        />
      </div>

      <div className="form-row">
        <label htmlFor="origen">Origen o regio</label>
        <input
          id="origen"
          name="origen"
          value={formData.origen}
          onChange={onFieldChange}
          placeholder="Exemple: Islandia"
          required
        />
      </div>

      <div className="form-row">
        <label htmlFor="tipus">Tipus o presentacio</label>
        <input
          id="tipus"
          name="tipus"
          value={formData.tipus}
          onChange={onFieldChange}
          placeholder="Exemple: Salat"
          required
        />
      </div>

      <div className="form-row">
        <label htmlFor="descripcio">Descripcio curta</label>
        <textarea
          id="descripcio"
          name="descripcio"
          value={formData.descripcio}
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
