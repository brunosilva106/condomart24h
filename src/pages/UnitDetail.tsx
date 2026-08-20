import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react"
import { getUnit, mapsEmbedUrl, mapsSearchUrl } from "../data/units"

export function UnitDetail() {
  const { slug } = useParams()
  const unit = slug ? getUnit(slug) : undefined
  const [index, setIndex] = useState(0)

  useEffect(() => {
    document.title = unit ? `${unit.name} | Condomart24h` : "Unidade não encontrada | Condomart24h"
  }, [unit])

  if (!unit) {
    return (
      <main className="flex min-h-svh flex-col items-center justify-center px-4 pt-16 text-center">
        <h1 className="text-3xl font-extrabold">Unidade não encontrada</h1>
        <p className="mt-3 text-muted">Essa página não existe ou o endereço mudou.</p>
        <Link to="/unidades" className="mt-6 font-semibold text-brand">
          Ver todas as unidades
        </Link>
      </main>
    )
  }

  const photos = unit.gallery?.length ? unit.gallery : [unit.image]
  const photo = photos[index] ?? unit.image

  return (
    <main className="pt-16">
      <section className="bg-gradient-to-br from-ink via-ink to-brand/40 py-12 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <Link to="/unidades" className="text-white/80 hover:text-white">
              ← Todas as unidades
            </Link>
            <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold uppercase">
              {unit.kind === "empresa" ? "Empresa" : "Condomínio"}
            </span>
          </div>
          <h1 className="mt-4 text-4xl font-extrabold">{unit.name}</h1>
          <p className="mt-3 flex items-start gap-2 text-white/85">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            {unit.address}
          </p>
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl bg-ice">
            <img src={photo} alt={unit.name} className="mx-auto max-h-[560px] w-full object-contain sm:object-cover sm:h-[520px]" />
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Foto anterior"
                  className="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow"
                  onClick={() => setIndex((value) => (value === 0 ? photos.length - 1 : value - 1))}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Próxima foto"
                  className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow"
                  onClick={() => setIndex((value) => (value === photos.length - 1 ? 0 : value + 1))}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-black/8 p-6">
              <h2 className="font-semibold">Informações</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{unit.description}</p>
              <a
                href={mapsSearchUrl(unit.address)}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
              >
                Como chegar
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-black/8">
              <iframe
                title={`Mapa de ${unit.name}`}
                src={mapsEmbedUrl(unit.address)}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
