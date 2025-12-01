import { movieApi } from "../../api/movie-api";

export const getMovieByIdAction = async(id) =>{

    try{
            
            const  response  = await movieApi.get(`/${id}`)
                
               const data = response.data;

                // 🎯 Mapeo de los datos relevantes
                const movie ={
                id: data.id,
                title: data.title,
                overview: data.overview,
                releaseDate: data.release_date,
                genres: data.genres?.map(g => g.name),
                poster: `https://image.tmdb.org/t/p/w500${data.poster_path}`,
                rating: data.vote_average,
                budget: data.budget,
                duration: data.runtime,
                production_companies: data.production_companies.map(c => c.name),
                originalTitle: data.original_title,
                    

                };
            //console.log(data)
            //console.log(id)
        //console.log("movie id" + id)

        
        return movie;
        
            }   
    catch{
            console.log("Error id")
            console.log(Error);
            throw "No se pudo lanzar get-movie-by-id movie";
        }

        
        
        
}


