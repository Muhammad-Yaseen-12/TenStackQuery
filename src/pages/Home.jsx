import React, { useState } from 'react'
import {
    useQuery
} from '@tanstack/react-query'
import { Link } from 'react-router-dom'
function Home() {
    let [search, setSearch] = useState("")
    const { isPending, error, data } = useQuery({
        queryKey: ['Recipe', search],
        queryFn: () =>
            fetch(search ? `https://dummyjson.com/recipes/search?q=${search}` : `https://dummyjson.com/recipes`).then((res) =>
                res.json(),
            ),
    })

    // if (isPending) return 'Loading...'

    if (error) return 'An error has occurred: ' + error.message
    console.log(data);


    return (
        <>
            {isPending && <h1>Loading</h1>}
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <div>
                {data?.recipes.map((data) => {
                    return (
                        <div key={data.id}>
                            <img src={data.image} width="300px" alt="" />
                            <p>{data.name}</p>
                            <p>{data.cuisine}</p>
                            <Link to={`/${data.id}`}>Recipe</Link>

                        </div>
                    )
                })}
            </div>
        </>
    )
}

export default Home