
import DatePicker from 'react-date-picker';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import type { DraftExpense, Value } from '../types';
import { categories } from '../data/categories';
import ErrorMessage from './ErrorMessage';
import useBudget from '../hooks/useBudget';
import 'react-calendar/dist/Calendar.css';
import 'react-date-picker/dist/DatePicker.css';

export default function ExpenseForm() {


  const [expense, setExpense] = useState<DraftExpense>({
    amount: 0,
    category: "",
    date: new Date(),
    expenseName: ""
  })

  const [error, setError] = useState("")
  const [previousAmount, setPreviousAmount] = useState(0)
  const { dispatch, state, availableAmount } = useBudget()

  useEffect(() => {

    if (state.expenseId) {
      const expense = state.expenses.find(ite => state.expenseId === ite.id)!;
      setPreviousAmount(expense.amount)
      setExpense(expense)
    }

  }, [state.expenseId])

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    const isAmountField = ['amount'].includes(name)

    setExpense({ ...expense, [name]: isAmountField ? Number(value) : value })
  }

  const handleChangeDate = (value: Value) => {
    setExpense({ ...expense, date: value })
  }

  const handleSumit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (Object.values(expense).includes('')) {
      setError("Todos los campos son obligatorios")
      return
    }

    if ((expense.amount - previousAmount) > availableAmount) {
      setError("Presupuesto superado")
      return
    }

    if (state.expenseId) {

      dispatch({ type: "update-expense", payload: { updateExpense: { id: state.expenseId, ...expense } } })

    } else {
      dispatch({ type: "add-expense", payload: { newExpense: expense } })

    }

    setExpense({
      amount: 0,
      category: "",
      date: new Date(),
      expenseName: ""
    })
    setPreviousAmount(0)

  }

  return (
    <div>
      <form className='space-y-5' onSubmit={handleSumit} >
        <legend className='uppercase text-center text-2xl font-black border-b-4 border-blue-500 py-2'>
          {state.expenseId ? "Actualizar Gasto" : "Nuevo Gasto"}
        </legend>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        <div className='flex flex-col gap-2'>
          <label
            className='text-xl'
            htmlFor="expenseName">
            Nombre Gasto:
          </label>
          <input

            type="text"
            id='expenseName'
            placeholder='Añade el Nombre del gasto'
            name='expenseName'
            className='bg-slate-100 p-2'
            value={expense.expenseName}
            onChange={handleChange}

          />
        </div>

        <div className='flex flex-col gap-2'>
          <label
            className='text-xl'
            htmlFor="amount">
            Cantidad:
          </label>
          <input
            type="number"
            id='amount'
            placeholder='Añade la cantidad del gasto: ej. 300'
            name='amount'
            className='bg-slate-100 p-2'
            value={expense.amount == 0 ? "" : expense.amount}
            onChange={handleChange}
          />
        </div>

        <div className='flex flex-col gap-2'>
          <label
            className='text-xl'
            htmlFor="category">
            Categoria:
          </label>
          <select

            id='category'
            name='category'
            className='bg-slate-100 p-2'
            value={expense.category}
            onChange={handleChange}

          >
            <option value={""}> --- Seleccione ---</option>
            {categories.map(category => (
              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>
            ))
            }
          </select>
        </div>


        <div className='flex flex-col gap-2'>
          <label
            className='text-xl'
            htmlFor="date">
            Fecha Gastos:
          </label>

          <DatePicker
            id='dete'
            className="bg-slate-100 p-2 border-0"
            value={expense.date}
            onChange={handleChangeDate}

          />
        </div>

        <input
          type="submit"
          value={state.expenseId ? "Actualizar Gasto " : "Registrar Gasto"}
          className='w-full bg-blue-600 cursor-pointer p-2 text-white font-bold rounded-md'
        />
      </form>
    </div>
  )
}
