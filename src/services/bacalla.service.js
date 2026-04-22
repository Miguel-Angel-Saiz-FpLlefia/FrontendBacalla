/** @typedef {import("@/types/bacalla").Bacalla} Bacalla */
/** @typedef {import("@/types/bacalla").CreateBacallaInput} CreateBacallaInput */

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  ""
).replace(/\/+$/, "");

function getBacallaBaseUrl() {
  if (!API_URL) {
    throw new Error("Missing NEXT_PUBLIC_API_URL or NEXT_PUBLIC_API_BASE_URL.");
  }

  if (API_URL.endsWith("/api")) {
    return `${API_URL}/mascotas`;
  }

  return `${API_URL}/api/mascotas`;
}

/**
 * @param {any} raw
 * @returns {Bacalla}
 */
function normalizeBacalla(raw) {
  const id = raw?.id ?? raw?._id;

  if (!id) {
    throw new Error("Missing id in backend response.");
  }

  return {
    id,
    nombre: raw?.nombre ?? "Sense nombre",
    tipo: raw?.raza ?? "Sense raza",
    raza: raw?.tipo ?? "Sense tipus",
    foto: raw?.foto ?? "Sense foto",
  };
}

/**
 * @param {unknown} payload
 * @returns {Bacalla[]}
 */
function parseList(payload) {
  const list = Array.isArray(payload)
    ? payload
    : (payload?.dades ?? payload?.data ?? payload?.items);

  if (!Array.isArray(list)) {
    throw new Error("Unexpected list response format.");
  }

  return list.map(normalizeBacalla);
}

/**
 * @param {unknown} payload
 * @returns {Bacalla}
 */
function parseSingle(payload) {
  const candidate =
    payload?.mascota ?? payload?.dada ?? payload?.data ?? payload;
  return normalizeBacalla(candidate);
}

/**
 * @param {Response} response
 * @returns {Promise<string | null>}
 */
async function readErrorMessage(response) {
  try {
    const payload = await response.json();
    return payload?.message ?? payload?.error ?? null;
  } catch {
    return null;
  }
}

export const bacallaService = {
  async getAll() {
    const response = await fetch(getBacallaBaseUrl(), { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`Error loading list (${response.status})`);
    }

    const payload = await response.json();
    return parseList(payload);
  },

  async getById(id) {
    const response = await fetch(`${getBacallaBaseUrl()}/${id}`, {
      cache: "no-store",
    });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`Error loading detail (${response.status})`);
    }

    const payload = await response.json();
    return parseSingle(payload);
  },

  /**
   * @param {CreateBacallaInput} data
   * @returns {Promise<Bacalla>}
   */
  async create(data) {
    const response = await fetch(getBacallaBaseUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const apiMessage = await readErrorMessage(response);
      throw new Error(
        apiMessage ?? `Error creating entry (${response.status})`,
      );
    }

    const payload = await response.json();
    return parseSingle(payload);
  },

  /**
   *
   * @param {string} id
   * @returns {Promise<void>}
   */

  async delete(id) {
    const response = await fetch(`${getBacallaBaseUrl()}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const apiMessage = await readErrorMessage(response);
      throw new Error(
        apiMessage ?? `Error eliminando el id ${response.status}`,
      );
    }
  },
};

export const getVarietats = () => bacallaService.getAll();
export const getVarietatById = (id) => bacallaService.getById(id);
export const createVarietat = (input) => bacallaService.create(input);
export const eliminarMascota = (id) => bacallaService.delete(id);
