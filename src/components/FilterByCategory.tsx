import { categories } from "../data/categories";
import useBudget from "../hooks/useBudget";

export default function FilterByCategory() {

  const {dispatch} = useBudget()

  return (
    <div className=" flex items-center gap-4 bg-white shadow-lg rounded-lg p-8">

      <h2 className="text-nowrap">Filtrar Gastos</h2>
      <select

        id='category'
        name='category'
        className='bg-slate-100 p-2 w-full rounded-md'
        onChange={(e)=>dispatch({type:"capture-category",payload:{currencyCategory:e.target.value}})}


      >
        <option value={""}> Todo </option>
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
  )
}
