import { useRef } from 'react';
import { useWindowDimensions, View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import MoviePoster from './moviePoster';


const MainSlideShow = ({movies}) => {
    //console.log("Entro MainSlideShow")
    const ref = useRef(null);
    const width = useWindowDimensions().width
    //console.log(movies)

  return (
    <View style={{width: "100%", height: 250}}>
      <Carousel 
        ref={ref}
        data={movies}
        renderItem={({item}) => <MoviePoster id={item.id} poster={item.poster} ></MoviePoster>}
        width={width / 1.7}
        height={250}
        style={{
            width: width + 50,
            height: 250,
            justifyContent: "center",
            alignItems: "center",
            marginLeft: -40
        }}
        mode='parallax'
        defaultIndex={1}
      />
    </View>
  )
}

export default MainSlideShow


