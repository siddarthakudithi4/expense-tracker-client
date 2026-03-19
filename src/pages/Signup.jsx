import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { signup } from '../api/expenses'

export default function Signup() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = await signup(email, password)
    if (data.error) { setError(data.error); return }
    localStorage.setItem('token', data.token)
    navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow w-80 flex flex-col gap-4">
        <h1 className="text-xl font-semibold">Create account</h1>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <input type="email" placeholder="Email" value={email}
          onChange={e => setEmail(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm" required />
        <input type="password" placeholder="Password" value={password}
          onChange={e => setPassword(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm" required />
        <button className="bg-black text-white rounded-lg py-2 text-sm">
          Sign up
        </button>
        <Link to="/login" className="text-center text-sm text-gray-500">
          Have an account? Log in
        </Link>
      </form>
    </div>
  )
}