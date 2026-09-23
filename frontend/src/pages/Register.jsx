import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    if (!name || !email || !password) {
      setError('All fields are required')
      return
    }
    const users = JSON.parse(localStorage.getItem('ubi_users') || '[]')
    if (users.find(u => u.email === email)) {
      setError('Email already registered')
      return
    }
    users.push({ name, email, password })
    localStorage.setItem('ubi_users', JSON.stringify(users))
    localStorage.setItem('ubi_auth', JSON.stringify({ email, name }))
    navigate('/')
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.14),_transparent_25%),radial-gradient(circle_at_bottom_left,_rgba(249,115,22,0.14),_transparent_30%)]" />
        <div className="relative mx-auto flex min-h-screen max-w-4xl items-center px-4 py-12 sm:px-6">
          <div className="w-full rounded-[32px] border border-slate-800 bg-slate-900/95 p-8 shadow-2xl backdrop-blur">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-orange-300">Create your account</p>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Register with UBI</h1>
              </div>
              <p className="max-w-sm text-sm text-slate-400">Secure and simple onboarding so you can start asking the AI right away.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4">
                <label className="block text-sm font-medium text-slate-300">
                  Full name
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-500/20"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-300">
                  Email address
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-500/20"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-300">
                  Password
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-500/20"
                  />
                </label>
              </div>

              {error && <div className="rounded-3xl bg-orange-500/10 px-4 py-3 text-orange-200 ring-1 ring-orange-500/30">{error}</div>}

              <button className="w-full rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-400">
                Create account
              </button>
            </form>

            <div className="mt-6 flex flex-col gap-3 border-t border-slate-800 pt-6 text-sm text-slate-400 sm:flex-row sm:justify-between">
              <p>Already have an account?</p>
              <Link to="/login" className="font-medium text-orange-300 transition hover:text-orange-200">
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
