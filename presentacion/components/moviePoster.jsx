
import { router } from "expo-router";
import { Image, Pressable } from "react-native";

const MoviePoster = ({id , poster , smallPoster = false}) => {
  return (
    <Pressable onPress={() => {
      router.push(`/movie/${id}`)
    }}>
        <Image
        source={{uri : poster}}
        style={{
            shadowColor: '#000',        
            shadowOffset: { width: 0, height: 4 }, 
            shadowOpacity: 0.3,          
            shadowRadius: 10,
            elevation: 8,
            borderRadius: 24,            
            width: smallPoster ? 110 : 170,            
            height: smallPoster ? 160 : 270,            
            backgroundColor: 'white',
            marginHorizontal: 5,

        }}
        
        contentFit="cover"
        />

    </Pressable>
  )
}


export default MoviePoster