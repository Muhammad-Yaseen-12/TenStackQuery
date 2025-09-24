import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'

function Recipe() {
  let { id } = useParams()

  const { isPending, error, data } = useQuery({
    queryKey: ['recipe', id],
    queryFn: () =>
      fetch(`https://dummyjson.com/recipes/${id}`).then((res) =>
        res.json(),
      ),
  })

  if (isPending) return <h1>Loading...</h1>
  if (error) return <h1>Error: {error.message}</h1>

  return (
    <div>
      <h2>{data.name}</h2>
      <img src={data.image} width="400px" alt={data.name} />
      <p><b>Cuisine:</b> {data.cuisine}</p>
      <p><b>Ingredients:</b> {data.ingredients.join(", ")}</p>
      <p><b>Instructions:</b> {data.instructions.join(" → ")}</p>
    </div>
  )
}

export default Recipe
