import Link from "next/link";
import BacallaForm from "@/components/BacallaForm";

export default function AfegirPage() {
  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="brand-block">
          <h1>Nova entrada de Bacalla</h1>
          <p>
            Formulari interactiu en component client per enviar peticions POST
            cap a l&apos;API.
          </p>
        </div>

        <nav className="nav-group" aria-label="Navegacio formulari">
          <Link href="/" className="pill-link">
            Tornar al llistat
          </Link>
        </nav>
      </header>

      <section className="form-shell">
        <BacallaForm />
      </section>
    </main>
  );
}
