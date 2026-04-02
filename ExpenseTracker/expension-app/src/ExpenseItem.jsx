import React from 'react'

export const ExpenseItem = ({ item, onDelete }) => {
  return (
    <div className="expension-item">
      <span>{item.title}</span>
      <span>{item.amount}</span>
      <button onClick={() => onDelete(item.id)}>X</button>
    </div>
  )
}