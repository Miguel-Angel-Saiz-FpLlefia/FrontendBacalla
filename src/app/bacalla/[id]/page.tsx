import Link from "next/link";
import { notFound } from "next/navigation";
import { getVarietatById } from "@/services/bacalla.service";

type DetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BacallaDetailPage({ params }: DetailPageProps) {
  const { id } = await params;
  const varietat = await getVarietatById(id);

  if (!varietat) {
    notFound();
  }

  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="brand-block">
          <h1>Detall de varietat</h1>
          <p>Informacio completa de la varietat seleccionada.</p>
        </div>

        <nav className="nav-group" aria-label="Navegacio detall">
          <Link href="/" className="pill-link">
            Llistat
          </Link>
          <Link href="/afegir" className="pill-link">
            Nova entrada
          </Link>
        </nav>
      </header>

      <section className="detail-panel">
        <h2>{varietat.nombre}</h2>
        <dl>
          <div>
            <dt>Identificador</dt>
            <dd>{varietat.id}</dd>
          </div>
          <div>
            <dt>Origen</dt>
            <dd>{varietat.tipo}</dd>
          </div>
          <div>
            <dt>Tipus</dt>
            <dd>{varietat.raza}</dd>
          </div>
          <div>
            <dt>Descripcio</dt>
            <dd>{varietat.foto}</dd>
          </div>
        </dl>
      </section>
      <button>Eliminar Mascota</button>
    </main>
  );
}
