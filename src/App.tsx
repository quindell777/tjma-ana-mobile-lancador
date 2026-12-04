import { BrowserRouter, Routes } from 'react-router-dom'
import { routesM5 } from '@/mobile/m5-lancador/routes'

/** Sistema ANA — versão mobile "Lançador". O login é a página inicial. */
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>{routesM5}</Routes>
    </BrowserRouter>
  )
}
