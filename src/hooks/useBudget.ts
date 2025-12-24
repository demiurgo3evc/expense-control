import { useContext } from 'react'
import { BudgetContext } from '../context/BudgetContext'

export default function useBudget() {

    const context = useContext(BudgetContext)

    if (!context) {
        alert("nbb")
        throw new Error ("No existe un contexto")
    }

    return context



}
