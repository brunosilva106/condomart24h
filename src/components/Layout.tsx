import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { site, whatsappUrl, withBase } from "../lib/site"

const links = [
  { to: "/", label: "Início" },
  { to: "/unidades", label: "Unidades" },
  { to: "/#faq", label: "FAQ" },
  { to: "/#contato", label: "Contato" },
]

export function Header() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const onHome = location.pathname === "/"
  const solid = !onHome || scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-white/95 text-ink shadow-sm backdrop-blur" : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="text-lg font-extrabold tracking-tight">
          Condomart<span className="text-brand">24h</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map((link) =>
            link.to.startsWith("/#") ? (
              <a key={link.to} href={onHome ? link.to.slice(1) : withBase(link.to)} className="hover:text-brand">
                {link.label}
              </a>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  isActive && link.to !== "/" ? "text-brand" : "hover:text-brand"
                }
              >
                {link.label}
              </NavLink>
            ),
          )}
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark"
          >
            WhatsApp
          </a>
        </nav>

        <button
          type="button"
          className="md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-white px-4 py-4 text-ink md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium">
            {links.map((link) =>
              link.to.startsWith("/#") ? (
                <a key={link.to} href={onHome ? link.to.slice(1) : withBase(link.to)}>
                  {link.label}
                </a>
              ) : (
                <Link key={link.to} to={link.to}>
                  {link.label}
                </Link>
              ),
            )}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-brand px-4 py-2 text-center font-semibold text-white"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export function Footer() {
  return (
    <footer className="bg-footer text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-xl font-bold text-brand">Condomart24h</p>
          <p className="mt-3 max-w-xs text-sm text-white/70">
            Mini mercados 24 horas para condomínios, com gestão completa e implantação sem custo.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">Serviços</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <a href={withBase("/#conceito")} className="hover:text-white">
                Implementação
              </a>
            </li>
            <li>
              <a href={withBase("/#conceito")} className="hover:text-white">
                Gestão completa
              </a>
            </li>
            <li>
              <a href={withBase("/#contato")} className="hover:text-white">
                Consultoria
              </a>
            </li>
            <li>
              <a href={withBase("/#conceito")} className="hover:text-white">
                Manutenção
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Contato</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <a className="hover:text-white" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={`tel:${site.phoneTel}`}>
                {site.phoneDisplay}
              </a>
            </li>
            <li>{site.city}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Condomart24h. Todos os direitos reservados.
      </div>
    </footer>
  )
}

export function WhatsAppFab() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Fale conosco no WhatsApp"
      className="fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg hover:scale-105"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.86 11.86 0 0 0 5.76 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.51-5.28c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.98c0 5.45-4.44 9.9-9.9 9.9Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      </svg>
    </a>
  )
}
