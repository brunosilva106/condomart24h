import { useEffect } from "react"
import { Link } from "react-router-dom"

export function NotFound() {
  useEffect(() => {
    document.title = "Página não encontrada | Condomart24h"
  }, [])

  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-4 pt-16 text-center">
      <p className="text-6xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 text-3xl font-extrabold">Página não encontrada</h1>
      <p className="mt-3 max-w-md text-muted">
        Esse endereço não existe. Volte para o início ou confira as unidades da Condomart24h.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="rounded-md bg-brand px-5 py-2.5 font-semibold text-white">
          Voltar ao início
        </Link>
        <Link to="/unidades" className="rounded-md border px-5 py-2.5 font-semibold">
          Ver unidades
        </Link>
      </div>
    </main>
  )
}
