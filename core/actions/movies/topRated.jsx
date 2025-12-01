import { movieApi } from "../../api/movie-api";

export const TopRatedAction = async ({page = 1, limit = 10}) => {
    console.log("Estoy en topRatedAction")

    try {
        console.log("Entro en try")
        const { data } = await movieApi.get('/top_rated' , {
            params:{
                page: page,
            },
        });
        //console.log("top_rated: "+JSON.stringify(data, null, 2))
        console.log("Llego al get")
        //console.log("top_rated: "+data)
        const movies = data.results.map(movie => ({
        id: movie.id,
        title: movie.title,
        description: movie.overview,
        releaseDate: new Date(movie.release_date),
        rating: movie.vote_average,
        poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
        backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
        
    }));
    //console.log(movies)

    return movies;

    } catch {
        console.log(Error);
        throw "No se pudo lanzar now playing movie";
    }


}



