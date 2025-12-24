import { useMemo } from 'react'
import {
    LeadingActions,
    SwipeableList,
    SwipeableListItem,
    SwipeAction,
    TrailingActions
} from 'react-swipeable-list'
import { categories } from '../data/categories'
import { formatDate } from '../helpers'
import type { Category, Expense } from '../types'
import AmountDisplay from './AmountDisplay'
import 'react-swipeable-list/dist/styles.css'
import useBudget from '../hooks/useBudget'


type Props = {
    expense: Expense
}

export default function ExpenseDetail({ expense }: Props) {

    const { dispatch } = useBudget()
    const category = useMemo(() => categories.find(i => expense.category === i.id)! as Category, [expense])

    const leadingActions = () => (
        <LeadingActions>
            <SwipeAction onClick={() => dispatch({ type: "capture-expense", payload: { id: expense.id } })}>
                Actualiza
            </SwipeAction>
        </LeadingActions>
    )

    const trailingActions = () => (
        < TrailingActions>
            <SwipeAction
                onClick={() => { dispatch({ type: "remove-expense", payload: { id: expense.id } }) }}
                destructive={true}
            >
                Eliminar
            </SwipeAction>
        </ TrailingActions>
    )

    return (
        <SwipeableList>

            <SwipeableListItem
                maxSwipe={1}
                leadingActions={leadingActions()}
                trailingActions={trailingActions()}
            >
                <div className={`bg-white shadow-lg p-10 w-full border-b border-gray-200 flex gap-5 items-center`}>
                    <div>
                        <img src={`/icono_${category?.icon}.svg`} alt="" className='w-14' />
                    </div>
                    <div className='flex-1 space-y-1'>
                        <p className='text-lg font-bold'>{category?.name}</p>
                        <p>{expense?.expenseName}</p>

                        <p className='text-slate-600 text-sm'>{formatDate(expense?.date!.toString())}</p>

                    </div>

                    <AmountDisplay
                        amount={expense.amount}

                    />

                </div>
            </SwipeableListItem>

        </SwipeableList>
    )
}
