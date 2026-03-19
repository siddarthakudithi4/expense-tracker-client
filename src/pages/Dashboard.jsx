import ChatBot from '../components/ChatBot'
import { useState, useEffect } from 'react'
import { useNavigate }        from 'react-router-dom'
import { getExpenses, deleteExpense, updateExpense } from '../api/expenses'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList'


export default function Dashboard() {
  const [expenses, setExpenses] = useState([])
  const [editing,  setEditing]  = useState(null)
  const [search,   setSearch]   = useState('')
  const [category, setCategory] = useState('')
  const navigate = useNavigate()

  const load = () =>
    getExpenses(search, category).then(setExpenses)

  useEffect(() => { load() }, [search, category])

  const handleDelete = async (id) => {
    await deleteExpense(id)
    setExpenses(expenses.filter(e => e.id !== id))
  }

  const handleToggle = async (expense) => {
    const updated = await updateExpense(expense.id, { paid: !expense.paid })
    setExpenses(expenses.map(e => e.id === expense.id ? updated : e))
  }

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  const total = expenses.reduce((s, e) => s + e.amount, 0)

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">My Expenses</h1>
        <div className="flex items-center gap-4">
          <span className="font-medium text-gray-700">
            Total: ₹{total.toFixed(2)}
          </span>
          <button onClick={logout}
            className="text-sm text-gray-500 hover:text-black">
            Logout
          </button>
        </div>
      </div>

      <ExpenseForm
        editing={editing}
        onSaved={() => { setEditing(null); load() }}
      />

      <ExpenseList
        expenses={expenses}
        search={search}       onSearchChange={setSearch}
        category={category}   onCategoryChange={setCategory}
        onEdit={setEditing}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />
        <ChatBot />
    </div>
  )
}