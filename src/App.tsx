import { useEffect } from "react"
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom"
import { Footer, Header, WhatsAppFab } from "./components/Layout"
import { Home } from "./pages/Home"
import { NotFound } from "./pages/NotFound"
import { UnitDetail } from "./pages/UnitDetail"
import { Units } from "./pages/Units"

function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" })
      }, 50)
      return () => window.clearTimeout(id)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToHash />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/unidades" element={<Units />} />
        <Route path="/unidades/:slug" element={<UnitDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <WhatsAppFab />
    </BrowserRouter>
  )
}
