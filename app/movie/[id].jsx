import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Text, View } from 'react-native';
import MovieHeader from '../../presentacion/components/movieHeader';
import { useMovie } from '../../presentacion/hooks/useMovie';


const MovieScreen = () => {

  const {id} = useLocalSearchParams();
  const {movieQuery} = useMovie(id);
  //console.log(movieQuery.data.title);

  if(movieQuery.isLoading){
    return(
      <View style={{flex: 1, justifyContent: "center" , alignItems: 'center'}}>
        <Text>Espere por favor</Text>
        <ActivityIndicator color="purple" size={30}></ActivityIndicator>
      </View>

    );
  }

  console.log(movieQuery.data);
  console.log("poster"+movieQuery.data.poster);
  return (
    <View style={{flex:1,} }>
                
      <MovieHeader poster={movieQuery.data.poster} originalTitle={movieQuery.data.originalTitle} title={movieQuery.data.title} 
      rating={movieQuery.data.rating} genres={movieQuery.data.genres} overview={movieQuery.data.overview} budget={movieQuery.data.budget}
      id={movieQuery.data.id}
      ></MovieHeader>
      
    
    </View>
  )
}

export default MovieScreen