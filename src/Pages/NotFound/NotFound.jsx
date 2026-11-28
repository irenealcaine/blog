import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div>
      <h1>404</h1>
      <p>Página no encontrada</p>
      <Link to={'/'} aria-label="Volver al inicio">../</Link>
    </div>
  )
}

export default NotFound