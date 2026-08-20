import { useEffect } from "react"
import { Link } from "react-router-dom"
import { units } from "../data/units"

export function Units() {
  useEffect(() => {
    document.title = "Unidades | Condomart24h"
  }, [])

  return (
    <main className="pt-16">
      <section className="bg-gradient-to-br from-ink via-ink to-brand/40 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link to="/" className="text-sm text-white/80 hover:text-white">
            ← Voltar
          </Link>
          <h1 className="mt-4 text-4xl font-extrabold">
            Nossas <span className="text-brand">unidades</span>
          </h1>
          <p className="mt-3 text-white/80">
            Conheça os condomínios e empresas onde a Condomart24h já está presente.
          </p>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3 sm:px-6">
          {units.map((unit) => (
            <Link
              key={unit.slug}
              to={`/unidades/${unit.slug}`}
              className="overflow-hidden rounded-2xl bg-ice shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <img src={unit.image} alt={unit.name} className="h-52 w-full object-cover" />
              <div className="p-4">
                <p className="text-xs font-semibold tracking-wide text-brand uppercase">
                  {unit.kind === "empresa" ? "Empresa" : "Condomínio"}
                </p>
                <h2 className="mt-1 font-semibold">{unit.name}</h2>
                <p className="mt-1 text-sm text-muted">
                  {unit.neighborhood} · {unit.city}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
