import React, { useState } from 'react'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../../Components/Input/Input';
import Button from '../../Components/Button/Button';
import usePageMeta from '../../hooks/usePageMeta';
import './Login.css'

const LogIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate()

  usePageMeta({
    title: "Iniciar sesión | Blog de Irene",
    description: "Acceso al área privada del Blog de Irene.",
    path: "/log-in",
    robots: "noindex, nofollow"
  })

  const handleLogin = async (e) => {
    e.preventDefault();
    const auth = getAuth();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/new-post')
    } catch (error) {
      setError("Lo siento, sólo yo puedo agregar nuevos posts :)");
    }
  };

  return (
    <div>
      <Link to={'/'} aria-label="Volver al inicio">../</Link>
      <form className='form' onSubmit={handleLogin} noValidate>
        <h1>Iniciar sesión</h1>

        <Input
          id="email"
          label="Correo electrónico"
          type="email"
          autoComplete="email"
          value={email}
          placeholder="Correo electrónico"
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          id="password"
          label="Contraseña"
          type="password"
          autoComplete="current-password"
          value={password}
          placeholder="Contraseña"
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button type="submit" value="Iniciar sesión" />

        {error && <p className='error' role="alert">{error}</p>}
      </form>
    </div>
  );
}

export default LogIn
