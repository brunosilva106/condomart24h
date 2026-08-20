export const site = {
  name: "Condomart24h",
  phoneDisplay: "(11) 98633-3233",
  phoneTel: "+5511986333233",
  email: "condomart24h@gmail.com",
  city: "São Paulo, SP",
  whatsappNumber: "5511986333233",
} as const

export function whatsappUrl(message?: string) {
  const text =
    message ??
    "Olá! Vim pelo site da Condomart24h e gostaria de uma proposta para meu condomínio."
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`
}
