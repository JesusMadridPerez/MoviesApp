import { useQuery } from "@tanstack/react-query"
import { getMovieByIdAction } from "../../core/actions/movies/get-movie-by-id"

export const useMovie = (id) =>{
    const movieQuery = useQuery({
        queryKey: ['movie' , id],
        queryFn: () => getMovieByIdAction(id),
        staleTime: 1000 * 60 * 60 * 24,

    })

    return {
        movieQuery,
    }

}