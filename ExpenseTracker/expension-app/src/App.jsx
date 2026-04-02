import { useEffect, useState } from 'react'
import './App.css'
import Expensionform from './Expensionform'
import ExpensionList from './ExpensionList'

function App() {

  const [expenses, setExpenses] = useState(()=>{
    const saved=localStorage.getItem("expenses")
    return saved?JSON.parse(saved):[];
  })

  useEffect(()=>{
       localStorage.setItem("expenses",JSON.stringify(expenses))
  },[expenses])


  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense])
  }

  const deleteExpense = (id) => {
    setExpenses((prev)=>prev.filter((item)=>item.id!=id))
    
  }
    const totalExpenses=expenses.reduce((sum,item)=>sum+item.amount,0)
  return (
    <div className="app-container">
      <h1> Expension Tracker APP</h1>

      <Expensionform onAddExpense={addExpense} />

      <h2 className="total"> total Expension:{totalExpenses.toFixed(2)}/-</h2>

      <ExpensionList expenses={expenses} onDelete={deleteExpense} />
    </div>
  )
}

export default App