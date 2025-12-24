import { useMemo, useState, type ChangeEvent } from 'react'
import useBudget from '../hooks/useBudget'

export default function BudgetForm() {


    const { dispatch} = useBudget()
    const [budget, setBudget] = useState(0)



    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setBudget(e.target.valueAsNumber)
    }

    const isValid = useMemo(() =>
        budget <= 0 || isNaN(budget)
        , [budget])

    const handleChangeSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        dispatch({ type: "add-budget", payload: { budget } })
    }

    return (
        <form className='space-y-5' onSubmit={handleChangeSubmit}>
            <div className='flex flex-col space-y-5'>
                <label htmlFor="budget" className='text-4xl text-blue-600 text-center'>
                    Definir Presupuesto
                </label>
                <input
                    type="number"
                    id='budget'
                    name="buget"
                    placeholder='Define tu presupuesto'
                    className='w-full bg-white border border-gray-200 p-2 rounded-md'
                    value={budget}
                    onChange={handleChange}
                />
            </div>
            <input
                type="submit"
                value={"Definir Presupuesto"}
                disabled={isValid}
                className='bg-blue-600 disabled:opacity-40 hover:bg-blue-700 cursor-pointer w-full p-2 text-white font-black rounded-md'
            />
        </form>
    )
}
