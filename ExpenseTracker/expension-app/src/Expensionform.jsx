import { useRef, useState } from 'react'

const Expensionform = ({ onAddExpense }) => {

  const titleRef = useRef()

  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")

  const handlerForm = (e) => {
    e.preventDefault()

    if (!title || !amount) {
      return alert("please enter both inputs")
    }

    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount)
    }

    onAddExpense(newExpense)

    setTitle("")
    setAmount("")
    titleRef.current.focus()
  }

  return (
    <form className="app-contaner" onSubmit={handlerForm}>
      <input
        type="text"
        placeholder="expension title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        ref={titleRef}
      />

      <input
        type="number"
        placeholder="Amount value"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button type="submit">Add Expension</button>
    </form>
  )
}

export default Expensionform