import React, { useState, useEffect } from 'react'
import './ExpenseTracker.css'

const ExpenseTracker = () => {
  const [transactions, setTransactions] = useState([])
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('expenses')
    if (saved) setTransactions(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(transactions))
  }, [transactions])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!description.trim() || !amount) return

    if (editId) {
      setTransactions(transactions.map(t => 
        t.id === editId 
          ? { ...t, description, amount: parseFloat(amount), type, date: new Date().toISOString() }
          : t
      ))
      setEditId(null)
    } else {
      setTransactions([{
        id: Date.now(),
        description,
        amount: parseFloat(amount),
        type,
        date: new Date().toISOString()
      }, ...transactions])
    }
    setDescription('')
    setAmount('')
    setType('expense')
  }

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  const editTransaction = (transaction) => {
    setDescription(transaction.description)
    setAmount(transaction.amount.toString())
    setType(transaction.type)
    setEditId(transaction.id)
  }

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)
  const balance = totalIncome - totalExpense

  return (
    <div className="expense-app">
      <div className="expense-container">
        
        {/* Left Side */}
        <div className="left-panel">
          <div className="app-header">
            <h1>Expense Tracker</h1>
            <p>Manage your money</p>
          </div>

          <div className="balance-card">
            <span className="balance-label">Total Balance</span>
            <div className={`balance-value ${balance >= 0 ? 'positive' : 'negative'}`}>
              ₹{balance.toFixed(2)}
            </div>
            <div className="balance-stats">
              <div className="income-stat">
                <span>Income</span>
                <strong>+₹{totalIncome.toFixed(2)}</strong>
              </div>
              <div className="expense-stat">
                <span>Expense</span>
                <strong>-₹{totalExpense.toFixed(2)}</strong>
              </div>
            </div>
          </div>

          <div className="form-card">
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
              <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
              <div className="type-buttons">
                <button
                  type="button"
                  className={`type-btn ${type === 'income' ? 'income-active' : ''}`}
                  onClick={() => setType('income')}
                >
                  + Income
                </button>
                <button
                  type="button"
                  className={`type-btn ${type === 'expense' ? 'expense-active' : ''}`}
                  onClick={() => setType('expense')}
                >
                  - Expense
                </button>
              </div>
              <button type="submit" className="submit-btn">
                {editId ? 'Update' : 'Add'}
              </button>
              {editId && (
                <button type="button" className="cancel-btn" onClick={() => {
                  setEditId(null)
                  setDescription('')
                  setAmount('')
                  setType('expense')
                }}>
                  Cancel
                </button>
              )}
            </form>
          </div>
        </div>

        {/* Right Side */}
        <div className="right-panel">
          <div className="transactions-header">
            <h3>Recent</h3>
            <span className="count">{transactions.length}</span>
          </div>
          
          {transactions.length === 0 ? (
            <div className="empty-state">
              <p>No transactions</p>
            </div>
          ) : (
            <div className="transactions-list">
              {transactions.slice(0, 6).map((t) => (
                <div key={t.id} className="transaction-item">
                  <div className="transaction-info">
                    <div className="title">{t.description}</div>
                    <div className="date">{new Date(t.date).toLocaleDateString()}</div>
                  </div>
                  <div className={`amount ${t.type}`}>
                    {t.type === 'income' ? '+' : '-'}₹{t.amount.toFixed(2)}
                  </div>
                  <div className="actions">
                    <button onClick={() => editTransaction(t)} className="edit">✏️</button>
                    <button onClick={() => deleteTransaction(t.id)} className="delete">🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default ExpenseTracker