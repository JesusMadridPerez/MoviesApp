import { nowPlayingAction } from '@/core/actions/movies/now-playing.jsx'
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { PopularMoviesAction } from '../../core/actions/movies/popular'
import { TopRatedAction } from '../../core/actions/movies/topRated'
import { UpcomingAction } from '../../core/actions/movies/upcoming'
export const useMovies = () =>{
    const nowPlayingQuery = useQuery({ 
        queryKey: ['movies' , 'nowPlaying'], 
        queryFn: nowPlayingAction,
        staleTime: 1000 * 60 * 60 * 24,
    })

    const popularQuery = useInfiniteQuery({ 
        queryKey: ['movies' , 'popular'], 
        queryFn: ({pageParam}) => {
            
            return PopularMoviesAction({page: pageParam})},

        staleTime: 1000 * 60 * 60 * 24,
        initialPageParam: 1,
        getNextPageParam: (lastPages , pages) => pages.length + 1,
    })

    const topRatedQuery = useInfiniteQuery({ 
        queryKey: ['movies' , 'top-rated'], 
        queryFn: ({pageParam}) => {
            
            return TopRatedAction({page: pageParam})},

        staleTime: 1000 * 60 * 60 * 24,
        initialPageParam: 1,
        getNextPageParam: (lastPages , pages) => pages.length + 1,
        
    })

    const upcomingQuery = useInfiniteQuery({ 
        queryKey: ['movies' , 'upcoming'], 
        queryFn:  ({pageParam}) => {
            
            return UpcomingAction({page: pageParam})},

        staleTime: 1000 * 60 * 60 * 24,
        initialPageParam: 1,
        getNextPageParam: (lastPages , pages) => pages.length + 1,
    })

    //console.log("useMovies")
    return{
        nowPlayingQuery,
        popularQuery,
        topRatedQuery,
        upcomingQuery,
    }


}





