import { createContext, useMemo, useReducer, type Dispatch, type ReactNode } from "react"
import { bugetReducer, initialState, type BudgetActions, type BudgetState } from "../reduce/budgetReducer"

type BudgetContextPrps = {
    state: BudgetState
    dispatch: Dispatch<BudgetActions>
    moneySpent: number
    availableAmount: number,
}

type BudgetProviderProps = {
    children: ReactNode
}

export const BudgetContext = createContext<BudgetContextPrps>(null!);


export const BudgetProvider = ({ children }: BudgetProviderProps) => {

    const [state, dispatch] = useReducer(bugetReducer, initialState)

    const moneySpent = useMemo(() => state.expenses.reduce((i, item) => i + (item.amount), 0), [state.expenses])
    const availableAmount = useMemo(() => state.budget - moneySpent, [state.budget, state.expenses])

    return (

        <BudgetContext.Provider
            value={{
                state,
                dispatch,
                moneySpent,
                availableAmount,
            }}
        >
            {children}
        </BudgetContext.Provider>
    )

}


