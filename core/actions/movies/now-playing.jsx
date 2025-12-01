import { movieApi } from "../../api/movie-api";

export const nowPlayingAction = async () => {
   

    try {
        
        const { data } = await movieApi.get('/now_playing');
       
        const movies = data.results.map(movie => ({
        id: movie.id,
        title: movie.title,
        description: movie.overview,
        releaseDate: new Date(movie.release_date),
        rating: movie.vote_average,
        poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
        backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
        
    }));
 

    return movies;

    } catch {
        console.log(Error);
        throw "No se pudo lanzar now playing movie";
    }


}



