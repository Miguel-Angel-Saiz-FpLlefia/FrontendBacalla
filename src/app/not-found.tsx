import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell">
      <section className="detail-panel">
        <h1>Entrada no trobada</h1>
        <p className="inline-note">
          L&apos;identificador demanat no existeix o no esta disponible a
          l&apos;API.
        </p>
        <div className="nav-group" style={{ marginTop: "1rem" }}>
          <Link href="/" className="pill-link">
            Tornar al llistat
          </Link>
        </div>
      </section>
    </main>
  );
}
