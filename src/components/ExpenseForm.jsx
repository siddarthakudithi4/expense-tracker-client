import { useState, useEffect } from 'react'
import { createExpense, updateExpense } from '../api/expenses'

const CATS  = ['Food', 'Transport', 'Bills', 'Shopping', 'Health', 'Other']
const EMPTY = { title: '', amount: '', category: 'Food', date: '' }

export default function ExpenseForm({ editing, onSaved }) {
  const [form, setForm] = useState(EMPTY)

  useEffect(() => {
    setForm(editing ? {
      title:    editing.title,
      amount:   editing.amount,
      category: editing.category,
      date:     editing.date.split('T')[0]
    } : EMPTY)
  }, [editing])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    editing
      ? await updateExpense(editing.id, form)
      : await createExpense(form)
    onSaved()
  }

  return (
    <form onSubmit={handleSubmit}
      className="bg-white border rounded-xl p-4 mb-6 flex flex-col gap-3">
      <h2 className="font-medium">{editing ? 'Edit' : 'Add'} expense</h2>
      <input placeholder="Title" value={form.title}
        onChange={e => set('title', e.target.value)}
        className="border rounded-lg px-3 py-2 text-sm" required />
      <div className="flex gap-3">
        <input type="number" placeholder="Amount" value={form.amount}
          onChange={e => set('amount', e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm w-32" required />
        <select value={form.category}
          onChange={e => set('category', e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm flex-1">
          {CATS.map(c => <option key={c}>{c}</option>)}
        </select>
        <input type="date" value={form.date}
          onChange={e => set('date', e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm" required />
      </div>
      <button className="bg-black text-white rounded-lg py-2 text-sm">
        {editing ? 'Update' : 'Add expense'}
      </button>
      {editing && (
        <button type="button" onClick={onSaved}
          className="text-sm text-gray-400 hover:text-gray-600">
          Cancel
        </button>
      )}
    </form>
  )
}