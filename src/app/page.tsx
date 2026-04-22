import Link from "next/link";
import { getVarietats } from "@/services/bacalla.service";
import { Bacalla } from "@/types/bacalla";

export default async function HomePage() {
  let varietats: Bacalla[] = [];
  let errorMessage: string | null = null;

  try {
    varietats = await getVarietats();
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "No s'ha pogut carregar el llistat.";
  }

  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="brand-block">
          <h1>Cataleg de Bacalla</h1>
          <p>
            Llistat de varietats i presentacions de bacalla consumides a cuina i
            comerc.
          </p>
        </div>

        <nav className="nav-group" aria-label="Navegacio principal">
          <Link href="/" className="pill-link">
            Llistat
          </Link>
          <Link href="/afegir" className="pill-link">
            Nova entrada
          </Link>
        </nav>
      </header>

      <section className="hero-card">
        <p className="inline-note">
          Aquest frontend consumeix una API REST externa. La URL base es
          configura amb <strong>NEXT_PUBLIC_API_BASE_URL</strong>.
        </p>
      </section>

      {errorMessage ? (
        <p className="feedback error">
          No s&apos;ha pogut obtenir el llistat: {errorMessage}
        </p>
      ) : (
        <section className="grid-cards">
          {varietats.map((item) => (
            <article key={item.id} className="data-card">
              <h2>{item.nom}</h2>
              <div className="badge-row">
                <span className="badge">{item.origen}</span>
                <span className="badge">{item.tipus}</span>
              </div>
              <p className="inline-note">{item.descripcio}</p>
              <Link href={`/bacalla/${item.id}`} className="cta-link">
                Veure detall
              </Link>
            </article>
          ))}
        </section>
      )}

      {!errorMessage && varietats.length === 0 ? (
        <p className="feedback">No hi ha dades disponibles ara mateix.</p>
      ) : null}
    </main>
  );
}
