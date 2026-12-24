import { withBase } from "../lib/site"

export type UnitKind = "condominio" | "empresa"

export type Unit = {
  slug: string
  name: string
  kind: UnitKind
  neighborhood: string
  city: string
  address: string
  image: string
  gallery?: string[]
  description?: string
}

const defaultDescription = (name: string) =>
  `O Condomart24h é um mini mercado de autoatendimento localizado no ${name}, criado para oferecer praticidade, segurança e conveniência aos moradores. Funcionando 24 horas por dia, disponibiliza uma seleção de produtos essenciais para o dia a dia, como alimentos, bebidas, itens de higiene pessoal, limpeza, snacks e congelados.`

export const units: Unit[] = [
  {
    slug: "cond-vista-da-represa-vila-rio-bonito",
    name: "Cond. Vista da represa Vila Rio Bonito",
    kind: "condominio",
    neighborhood: "Socorro",
    city: "São Paulo",
    address: "Socorro, São Paulo, SP",
    image: "/units/cond-vista-da-represa-vila-rio-bonito.jpg",
  },
  {
    slug: "edificio-amazonas",
    name: "Edifício Amazonas",
    kind: "condominio",
    neighborhood: "Parque Maria Helena",
    city: "São Paulo",
    address: "R. Anália Dolácio Albino, Parque Maria Helena, São Paulo, SP, 05854-020",
    image: "/units/edificio-amazonas.jpg",
    description:
      "O Condomart24h é um mini mercado de autoatendimento localizado no Condomínio Amazonas, criado para oferecer praticidade, segurança e conveniência aos moradores. Funcionando 24 horas por dia, disponibiliza uma seleção de produtos essenciais para o dia a dia, como alimentos, bebidas, itens de higiene pessoal, limpeza, snacks, congelados e muito mais.",
  },
  {
    slug: "edificio-tamisa",
    name: "Edifício Tâmisa",
    kind: "condominio",
    neighborhood: "Parque Maria Helena",
    city: "São Paulo",
    address: "Parque Maria Helena, São Paulo, SP",
    image: "/units/edificio-tamisa.jpg",
  },
  {
    slug: "edificio-sena",
    name: "Edifício Sena",
    kind: "condominio",
    neighborhood: "Parque Maria Helena",
    city: "São Paulo",
    address: "Rua Paulino Vital de Morais, 395, Parque Maria Helena, São Paulo, SP, 05855-000",
    image: "/units/edificio-sena.jpg",
  },
  {
    slug: "residencial-vila-verde",
    name: "Condomínio Residencial Vila Verde",
    kind: "condominio",
    neighborhood: "Jardim Mônica",
    city: "São Paulo",
    address: "Jardim Mônica, São Paulo, SP",
    image: "/units/residencial-vila-verde.jpg",
  },
  {
    slug: "residencial-padua",
    name: "Condomínio Residencial Pádua",
    kind: "condominio",
    neighborhood: "Vila Prel",
    city: "São Paulo",
    address: "Vila Prel, São Paulo, SP",
    image: "/units/residencial-padua.jpg",
  },
  {
    slug: "renova-energia",
    name: "Renova Energia",
    kind: "empresa",
    neighborhood: "Vila Olímpia",
    city: "São Paulo",
    address: "Vila Olímpia, São Paulo, SP",
    image: "/units/renova-energia.jpg",
    description:
      "Unidade Condomart24h na Renova Energia, com mini mercado de autoatendimento 24 horas para colaboradores, com mix de alimentos, bebidas e itens do dia a dia.",
  },
  {
    slug: "belliz-company",
    name: "Belliz Company",
    kind: "empresa",
    neighborhood: "Vila Nova Conceição",
    city: "São Paulo",
    address: "Vila Nova Conceição, São Paulo, SP",
    image: "/units/belliz-company.jpg",
    description:
      "Unidade Condomart24h na Belliz Company, com mini mercado de autoatendimento 24 horas para o dia a dia da equipe.",
  },
  {
    slug: "serra-ribeiro-iii",
    name: "Condomínio Serra Ribeiro III",
    kind: "condominio",
    neighborhood: "Jardim Germânia",
    city: "São Paulo",
    address: "Jardim Germânia, São Paulo, SP",
    image: "/units/serra-ribeiro-iii.jpg",
  },
  {
    slug: "zoom-vila-das-belezas",
    name: "Condomínio Zoom Vila das Belezas",
    kind: "condominio",
    neighborhood: "Parque Arariba",
    city: "São Paulo",
    address: "Parque Arariba, São Paulo, SP",
    image: "/units/zoom-vila-das-belezas.jpg",
  },
  {
    slug: "metrocasa-vila-sonia",
    name: "Metrocasa Vila Sônia",
    kind: "condominio",
    neighborhood: "Vila Andrade",
    city: "São Paulo",
    address: "Vila Andrade, São Paulo, SP",
    image: "/units/metrocasa-vila-sonia.jpg",
  },
  {
    slug: "way-butanta",
    name: "Condomínio Way Butantã",
    kind: "condominio",
    neighborhood: "Cidade dos Bandeirantes",
    city: "São Paulo",
    address: "Cidade dos Bandeirantes, São Paulo, SP",
    image: "/units/way-butanta.jpg",
  },
  {
    slug: "jacaranda-reserva-raposo",
    name: "Condomínio Jacarandá - Reserva Raposo",
    kind: "condominio",
    neighborhood: "Jardim Boa Vista",
    city: "São Paulo",
    address: "Jardim Boa Vista, São Paulo, SP",
    image: "/units/jacaranda-reserva-raposo.jpg",
  },
  {
    slug: "place-vendome",
    name: "Conjunto Residencial Place Vendôme",
    kind: "condominio",
    neighborhood: "Jardim Los Angeles",
    city: "São Paulo",
    address: "Jardim Los Angeles, São Paulo, SP",
    image: "/units/place-vendome.jpg",
  },
].map((unit: Omit<Unit, "kind"> & { kind: string }) => ({
  ...unit,
  image: withBase(unit.image),
  gallery: unit.gallery?.map(withBase),
  kind: unit.kind as UnitKind,
  description: unit.description ?? defaultDescription(unit.name),
}))

export function getUnit(slug: string) {
  return units.find((unit) => unit.slug === slug)
}

export function mapsSearchUrl(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}

export function mapsEmbedUrl(address: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
}
