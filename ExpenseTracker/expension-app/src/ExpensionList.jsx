import React from 'react'
import { ExpenseItem } from './ExpenseItem'

const ExpensionList = ({ expenses, onDelete }) => {

  if (expenses.length === 0) {
    return <p className='no-expense'>No expense yet</p>
  }

  return (
    <div className="expension-list">
      {expenses.map((item) => (
        <ExpenseItem
          key={item.id}
          item={item}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default ExpensionList