import React from 'react'
import { Link } from 'react-router-dom'
import usePageMeta from '../../hooks/usePageMeta'

const NotFound = () => {
  usePageMeta({
    title: "Página no encontrada | Blog de Irene",
    description: "La página que buscas no existe.",
    path: "/404",
    robots: "noindex, nofollow"
  })

  return (
    <div>
      <h1>404</h1>
      <p>Página no encontrada</p>
      <Link to={'/'} aria-label="Volver al inicio">../</Link>
    </div>
  )
}

export default NotFound