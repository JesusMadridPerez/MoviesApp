import { useQuery } from "@tanstack/react-query"
import { getActorsbyMovie } from "../../core/actions/movies/cast"

export const useCast = (id) =>{
    const castQuery = useQuery({
        queryKey: ['cast' , id],
        queryFn: () => getActorsbyMovie(id),
        staleTime: 1000 * 60 * 60 * 24,

    })

    return {
        castQuery,
    }

}