import { movieApi } from "../../api/movie-api";

export const getActorsbyMovie = async(id) =>{

    try{
            
            const  response  = await movieApi.get(`/${id}/credits`)
                
               const data = response.data;

                // 🎯 Mapeo de los datos relevantes
                const credits ={
                Movieid: data.id,
                cast: data.cast?.map(cast => ({
                    gender: cast.gender,
                    PersonId: cast.id,
                    known_for_department: cast.known_for_department,
                    nameActor: cast.name,
                    popularity: cast.popularity,
                    poster: cast.profile_path,
                    character: cast.character,
                    cast_id: cast.cast_id,
                    credit_id: cast.credit_id,

                })),
                crew: data.crew?.map(crew => ({
                    PersonId: crew.id,
                    gender: crew.gender,
                    known_for_department: crew.known_for_department,
                    name: crew.name,
                    popularity: crew.popularity,
                    poster: crew.profile_path,
                    credit_id: crew.credit_id,
                    department: crew.department,
                    job: crew.job
                }))

                };
            console.log("actores datos: ",credits)
            //console.log(id)
        console.log("cast id" + credits.Movieid)
              
        
        return credits;
        
            }   
    catch{
            console.log("Error id")
            console.log(Error);
            throw "No se pudo lanzar get-movie-by-id movie";
        }

        
        
        
}
