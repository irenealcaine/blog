import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className='footer'>
      <nav aria-label="Pie de página">
        <ul>
          <li><a href="mailto:irenealcainealvarez@gmail.com?Subject=Charlemos!" rel="noopener noreferrer" target="_blank">/contacto<span className="visually-hidden"> (se abre en una pestaña nueva)</span></a></li>
          <li><a href="https://github.com/irenealcaine" rel="noopener noreferrer" target="_blank">/github<span className="visually-hidden"> (se abre en una pestaña nueva)</span></a></li>
          <li><a href="https://www.linkedin.com/in/irenealcaine/" rel="noopener noreferrer" target="_blank">/linkedin<span className="visually-hidden"> (se abre en una pestaña nueva)</span></a></li>
          <li><a href="https://irenealcainealvarez.es" rel="noopener noreferrer" target="_blank">/portfolio<span className="visually-hidden"> (se abre en una pestaña nueva)</span></a></li>
          <li><Link to={'/new-post'}>/nuevo-post</Link></li>
        </ul>
      </nav>
    </footer>
  )
}

export default Footer