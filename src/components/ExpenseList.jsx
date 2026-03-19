export default function ExpenseList({
  expenses, search, onSearchChange,
  category, onCategoryChange,
  onEdit, onDelete, onToggle
}) {
  const CATS = ['', 'Food', 'Transport', 'Bills', 'Shopping', 'Health', 'Other']

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <input placeholder="Search..." value={search}
          onChange={e => onSearchChange(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm flex-1" />
        <select value={category}
          onChange={e => onCategoryChange(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm">
          {CATS.map(c => (
            <option key={c} value={c}>{c || 'All categories'}</option>
          ))}
        </select>
      </div>

      {expenses.length === 0 && (
        <p className="text-center text-gray-400 py-10">No expenses yet. Add one above!</p>
      )}

      {expenses.map(e => (
        <div key={e.id}
          className="flex items-center gap-3 p-3 border rounded-xl mb-2 bg-white">
          <input type="checkbox" checked={e.paid}
            onChange={() => onToggle(e)}
            className="w-4 h-4 cursor-pointer" />
          <div className="flex-1">
            <p className={`text-sm font-medium ${e.paid ? 'line-through text-gray-400' : ''}`}>
              {e.title}
            </p>
            <p className="text-xs text-gray-400">
              {e.category} · {new Date(e.date).toLocaleDateString()}
            </p>
          </div>
          <span className="font-medium text-sm">₹{e.amount}</span>
          <button onClick={() => onEdit(e)}
            className="text-xs text-blue-500 hover:text-blue-700">Edit</button>
          <button onClick={() => onDelete(e.id)}
            className="text-xs text-red-400 hover:text-red-600">Del</button>
        </div>
      ))}
    </div>
  )
}