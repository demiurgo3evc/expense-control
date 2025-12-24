import useBudget from '../hooks/useBudget'
import ExpenseDetail from './ExpenseDetail'

export default function ExpenseList() {

    const { state } = useBudget()

    let expenseFilter = state.categoryId ? state.expenses.filter(i => state.categoryId === i.category) : state.expenses;

    return (
        <div className='space-y-3 '>
            {expenseFilter?.length == 0 ?
                <p className='text-gray-600 text-2xl font-bold'>No hay gastos</p>
                :
                <>
                    <p className='text-gray-600 text-2xl font-bold'>Listado de Gastos.</p>

                    {expenseFilter?.map(item => (

                        < ExpenseDetail
                            key={item.id}
                            expense={item} />

                    ))}
                </>
            }

        </div>
    )
}
