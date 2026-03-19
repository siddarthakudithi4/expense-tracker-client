const API  = import.meta.env.VITE_API_URL || ''
const BASE = `${API}/api/expenses`

function headers() {
  const token = localStorage.getItem('token')
  return {
    'Content-Type':  'application/json',
    'Authorization': `Bearer ${token}`
  }
}

export const getExpenses = async (search = '', category = '') => {
  const params = new URLSearchParams()
  if (search)   params.set('search',   search)
  if (category) params.set('category', category)
  const res = await fetch(`${BASE}?${params}`, { headers: headers() })
  return res.json()
}

export const createExpense = async (data) => {
  const res = await fetch(BASE, {
    method:  'POST',
    headers: headers(),
    body:    JSON.stringify(data)
  })
  return res.json()
}

export const updateExpense = async (id, data) => {
  const res = await fetch(`${BASE}/${id}`, {
    method:  'PATCH',
    headers: headers(),
    body:    JSON.stringify(data)
  })
  return res.json()
}

export const deleteExpense = async (id) => {
  await fetch(`${BASE}/${id}`, {
    method:  'DELETE',
    headers: headers()
  })
}
export const signup = async (email, password) => {
  const res = await fetch(`${API}/api/auth/signup`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ email, password })
  })
  return res.json()
}

export const login = async (email, password) => {
  const res = await fetch(`${API}/api/auth/login`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ email, password })
  })
  return res.json()
}