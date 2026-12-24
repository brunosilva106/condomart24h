import { useEffect, useState } from "react"
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  LayoutGrid,
  MapPin,
  Phone,
  Mail,
  Shield,
  ShoppingCart,
  TrendingUp,
  Users,
  Refrigerator,
} from "lucide-react"
import { Link } from "react-router-dom"
import { faqs } from "../data/faqs"
import { units } from "../data/units"
import { site, whatsappUrl, withBase } from "../lib/site"

export function Home() {
  useEffect(() => {
    document.title = "Condomart24h - Mini Mercados para Condomínios 24 Horas"
  }, [])

  return (
    <main>
      <Hero />
      <Concept />
      <Benefits />
      <UnitsShowcase />
      <Install />
      <Brands />
      <Contact />
      <Faq />
    </main>
  )
}

function Hero() {
  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden">
      <img
        src={withBase("/units/edificio-sena.jpg")}
        alt="Mini mercado Condomart24h"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/65 to-ink/80" />
      <div className="relative z-10 mx-auto max-w-3xl px-4 py-28 text-center text-white">
        <span className="inline-flex rounded-full bg-brand/90 px-3 py-1 text-xs font-semibold">
          Disponível 24 horas
        </span>
        <h1 className="mt-6 text-5xl font-extrabold tracking-tight sm:text-6xl">Condomart24h</h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-white/85 sm:text-lg">
          Transforme seu condomínio com um mini mercado moderno e completo. Praticidade e
          conveniência ao alcance de todos os moradores.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#conceito"
            className="inline-flex h-12 items-center rounded-md bg-brand px-8 text-base font-semibold text-white shadow-lg hover:bg-brand-dark"
          >
            Conheça nossas soluções
          </a>
          <Link
            to="/unidades"
            className="inline-flex h-12 items-center rounded-md border-2 border-white bg-transparent px-8 text-base font-semibold text-white hover:bg-white hover:text-ink"
          >
            Ver nossas unidades
          </Link>
        </div>
      </div>
      <a
        href="#conceito"
        aria-label="Rolar para o conteúdo"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/40 p-2 text-white/80"
      >
        <ChevronRight className="h-4 w-4 rotate-90" />
      </a>
    </section>
  )
}

function Concept() {
  return (
    <section id="conceito" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-extrabold sm:text-4xl">
          O Conceito <span className="text-brand">Condomart24h</span>
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-muted">
          Somos especialistas em implementar e gerenciar mini mercados dentro de condomínios
          residenciais. Nossa solução oferece praticidade e comodidade aos moradores, que podem
          fazer suas compras sem sair do prédio, a qualquer hora do dia ou da noite. Oferecemos os
          melhores preços do mercado de condomínios — imbatíveis e pensados para caber no seu
          bolso. Esse é o nosso diferencial!
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            {
              value: "24/7",
              title: "Disponibilidade total",
              text: "Seu mini mercado funcionando 24 horas por dia, 7 dias por semana",
            },
            {
              value: "100%",
              title: "Gestão completa",
              text: "Cuidamos de tudo: estoque, reposição, limpeza e manutenção",
            },
            {
              value: "+1000",
              title: "Produtos",
              text: "Variedade completa de produtos para o dia a dia",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-ice bg-white px-6 py-8 shadow-sm">
              <p className="text-3xl font-extrabold text-brand">{item.value}</p>
              <p className="mt-2 font-semibold">{item.title}</p>
              <p className="mt-2 text-sm text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Benefits() {
  const items = [
    {
      icon: Clock3,
      title: "Conveniência 24h",
      text: "Oferecemos aos moradores a praticidade de fazer suas compras a qualquer hora, sem precisar sair do conforto do condomínio.",
    },
    {
      icon: ShoppingCart,
      title: "Variedade de produtos",
      text: "Amplo mix de produtos: bebidas, alimentos, higiene pessoal e muito mais",
    },
    {
      icon: Building2,
      title: "Valorização do imóvel",
      text: "Um diferencial que aumenta o valor e a atratividade do seu condomínio",
    },
    {
      icon: Shield,
      title: "Segurança total",
      text: "Sistema de controle de acesso e monitoramento 24 horas",
    },
    {
      icon: TrendingUp,
      title: "Receita extra",
      text: "Hoje, somos a melhor oportunidade de retorno financeiro para o seu condomínio: preços baixos que incentivam mais compras e geram mais cashback. Simples assim!",
    },
    {
      icon: Users,
      title: "Gestão profissional",
      text: "Equipe especializada cuida de toda operação e logística",
    },
  ]

  return (
    <section className="bg-wash py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Benefícios para <span className="text-brand">seu condomínio</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            Descubra como um mini mercado pode transformar a experiência dos moradores e agregar
            valor ao seu empreendimento
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className="rounded-xl bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-ice text-brand">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function UnitsShowcase() {
  const [index, setIndex] = useState(0)
  const current = units[index]

  return (
    <section id="unidades" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Nossos <span className="text-brand">mini mercados</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            Lojas modernas, bem equipadas e com layout otimizado para oferecer a melhor experiência
            de compra aos moradores
          </p>
        </div>

        <Link
          to={`/unidades/${current.slug}`}
          className="relative mt-10 block overflow-hidden rounded-2xl bg-ice"
        >
          <img
            src={current.image}
            alt={current.name}
            className="h-[420px] w-full object-cover sm:h-[520px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <h3 className="text-2xl font-bold">{current.name}</h3>
            <p className="text-sm text-white/80">
              {current.neighborhood} · {current.city}
            </p>
          </div>
        </Link>

        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            aria-label="Unidade anterior"
            className="flex h-9 w-9 items-center justify-center rounded-full border bg-white"
            onClick={() => setIndex((value) => (value === 0 ? units.length - 1 : value - 1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Próxima unidade"
            className="flex h-9 w-9 items-center justify-center rounded-full border bg-white"
            onClick={() => setIndex((value) => (value === units.length - 1 ? 0 : value + 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-7">
          {units.map((unit, unitIndex) => (
            <button
              key={unit.slug}
              type="button"
              onClick={() => setIndex(unitIndex)}
              className={`overflow-hidden rounded-xl border-2 bg-ice text-left ${
                unitIndex === index ? "border-brand opacity-100" : "border-transparent opacity-60"
              }`}
            >
              <img src={unit.image} alt="" className="h-24 w-full object-cover" />
              <p className="truncate px-2 py-2 text-[11px] font-medium">{unit.name}</p>
            </button>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/unidades"
            className="inline-flex rounded-md bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
          >
            Ver todas as unidades
          </Link>
        </div>
      </div>
    </section>
  )
}

function Install() {
  const items = [
    {
      icon: MapPin,
      title: "Área ideal para instalação",
      text: "Avaliamos o espaço do condomínio e definimos o melhor ponto para circulação e segurança.",
    },
    {
      icon: LayoutGrid,
      title: "Layout otimizado e atrativo",
      text: "Projeto pensado para o morador encontrar o que precisa rápido, em qualquer horário.",
    },
    {
      icon: Refrigerator,
      title: "Refrigeradores e prateleiras",
      text: "Equipamos a loja com geladeiras, gondolas e totem de autoatendimento prontos para operar.",
    },
  ]

  return (
    <section className="bg-wash py-16">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3 sm:px-6">
        {items.map((item) => (
          <div key={item.title} className="rounded-xl bg-white p-6 text-center shadow-sm">
            <item.icon className="mx-auto h-8 w-8 text-brand" />
            <h3 className="mt-3 font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-muted">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Brands() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-extrabold sm:text-4xl">
          As melhores marcas <span className="text-brand">você encontra aqui</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted">
          Trabalhamos com produtos das principais marcas do mercado para oferecer qualidade,
          variedade e confiança em cada compra.
        </p>
        <img
          src={withBase("/brands/parceiros.jpg")}
          alt="Marcas parceiras: Coca-Cola, Nestlé, Heineken, Del Valle, Red Bull, Nutella, Pilão, Guaraná Antarctica e outras"
          className="mx-auto mt-10 w-full max-w-4xl rounded-xl"
        />
        <p className="mt-6 text-sm text-muted">
          Mais de 30 marcas nacionais e internacionais para atender você com qualidade, praticidade
          e os melhores preços, 24 horas por dia.
        </p>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contato" className="scroll-mt-20 bg-wash py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-extrabold sm:text-4xl">
          Pronto para transformar <span className="text-brand">seu condomínio?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted">
          Entre em contato conosco e descubra como podemos levar praticidade e conveniência para os
          moradores do seu condomínio
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          <a href={`tel:${site.phoneTel}`} className="rounded-xl bg-white p-6 shadow-sm">
            <Phone className="mx-auto h-6 w-6 text-brand" />
            <h3 className="mt-3 font-semibold">Telefone</h3>
            <p className="mt-1 text-muted">{site.phoneDisplay}</p>
          </a>
          <a href={`mailto:${site.email}`} className="rounded-xl bg-white p-6 shadow-sm">
            <Mail className="mx-auto h-6 w-6 text-brand" />
            <h3 className="mt-3 font-semibold">Email</h3>
            <p className="mt-1 text-muted">{site.email}</p>
          </a>
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <MapPin className="mx-auto h-6 w-6 text-brand" />
            <h3 className="mt-3 font-semibold">Localização</h3>
            <p className="mt-1 text-muted">{site.city}</p>
          </div>
        </div>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex rounded-md bg-brand px-10 py-3 text-lg font-semibold text-white hover:bg-brand-dark"
        >
          Solicite uma proposta pelo nosso WhatsApp
        </a>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold">Perguntas frequentes</h2>
          <p className="mt-3 text-muted">
            Tire as principais dúvidas sobre a Condomart24h. Se não encontrar sua resposta, entre em
            contato com nossa equipe.
          </p>
        </div>
        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = open === index
            return (
              <div
                key={faq.question}
                className={`rounded-xl border ${isOpen ? "border-brand" : "border-black/8"} bg-white`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium"
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  {faq.question}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ice text-brand">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{faq.answer}</p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
