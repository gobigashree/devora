import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'
import { api } from './api'
import Profile from './Profile'

const messages: Record<string, string> = {
  '400': 'Check your details. Passwords need at least 8 characters.',
  '401': 'Wrong email or password.',
  '409': 'This email is already registered.',
}

function AuthForm({ signup }: { signup?: boolean }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function submit(e: FormEvent) {
    e.preventDefault()
    setError('')
    try {
      if (signup) await api('/auth/register', form)
      const { accessToken } = await api<{ accessToken: string }>('/auth/login', {
        email: form.email,
        password: form.password,
      })
      sessionStorage.setItem('token', accessToken)
      navigate('/')
    } catch (err) {
      setError(messages[(err as Error).message] ?? 'Something went wrong.')
    }
  }

  const field = (key: keyof typeof form, type: string) => (
    <p>
      <input
        type={type}
        placeholder={key}
        required
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
      />
    </p>
  )

  return (
    <form onSubmit={submit}>
      <h1>{signup ? 'Create account' : 'Log in'}</h1>
      {signup && field('name', 'text')}
      {field('email', 'email')}
      {field('password', 'password')}
      <button>{signup ? 'Sign up' : 'Log in'}</button>
      {error && <p role="alert">{error}</p>}
      <p>
        {signup ? <Link to="/login">I have an account</Link> : <Link to="/signup">Create an account</Link>}
      </p>
    </form>
  )
}

function Home() {
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  function logout() {
    sessionStorage.removeItem('token')
    navigate('/login')
  }

  useEffect(() => {
    api<{ email: string }>('/users/me')
      .then((user) => setEmail(user.email))
      .catch(() => navigate('/login'))
  }, [navigate])

  return (
    <>
      <h1>Welcome to Devora</h1>
      <p>{email}</p>
      <p><Link to="/profile">Edit profile</Link></p>
      <button onClick={logout}>Log out</button>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<AuthForm key="login" />} />
        <Route path="/signup" element={<AuthForm key="signup" signup />} />
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  )
}