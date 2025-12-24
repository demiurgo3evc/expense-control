import { v4 as uuidv4 } from 'uuid'
import type { Category, DraftExpense, Expense } from "../types"

export type BudgetActions =
    { type: "add-budget", payload: { budget: number } } |
    { type: "show-modal" } |
    { type: "add-expense", payload: { newExpense: DraftExpense } } |
    { type: "remove-expense", payload: { id: Expense['id'] } } |
    { type: "capture-expense", payload: { id: Expense['id'] } } |
    { type: "update-expense", payload: { updateExpense: Expense } } |
    { type: "capture-category", payload: { currencyCategory: Category['id'] } } |
    { type: "reset-app" }

export type BudgetState = {
    budget: number,
    modal: boolean,
    expenses: Expense[],
    expenseId: Expense["id"]
    categoryId: Category["id"]
}

const getDataExpense = () => {
    const expenses = localStorage.getItem("expenses");
    return expenses ? JSON.parse(expenses) : []
}

const initBudget = () => {
    const budget = localStorage.getItem("budget");
    return budget ? JSON.parse(budget) : 0
}

export const initialState: BudgetState = {
    budget: initBudget(),
    modal: false,
    expenses: getDataExpense(),
    expenseId: "",
    categoryId: ""
}

export const bugetReducer = (
    state: BudgetState,
    action: BudgetActions
) => {

    switch (action.type) {

        case "add-budget":

            return {
                ...state,
                budget: action.payload.budget
            }
        case "show-modal":

            return {
                ...state,
                modal: !state.modal,
                expenseId: !state.modal ? "" : state.expenseId

            }

        case "add-expense":


            return {
                ...state,
                expenses: [...state.expenses, { ...action.payload.newExpense, id: uuidv4() }],
                modal: false
            }
        case "remove-expense":


            return {
                ...state,
                expenses: state.expenses.filter(item => action.payload.id !== item.id),

            }
        case "capture-expense":


            return {
                ...state,
                expenseId: action.payload.id,
                modal: true

            }
        case "update-expense":

            return {
                ...state,
                expenses: state.expenses.map(item => item.id === action.payload.updateExpense.id ? action.payload.updateExpense : item),
                modal: false,
                expenseId: ""

            }

        case "reset-app":

            localStorage.removeItem("budget")
            localStorage.removeItem("expenses")

            return {

                budget: 0,
                expenses: [],
                modal: false,
                expenseId: "",
                categoryId: ""

            }

        case "capture-category":

            return {
                ...state,
                categoryId: action.payload.currencyCategory,
            }

        default:
            break;
    }

    return state

}