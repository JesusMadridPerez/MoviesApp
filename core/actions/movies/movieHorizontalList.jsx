
import { useEffect, useRef } from 'react'
import { FlatList, View } from 'react-native'
import MoviePoster from '../../../presentacion/components/moviePoster'


const MovieHorizontalList = ({movies , loadNextPage}) => {
    //console.log("MovieHorizontalList")


    const isLoading = useRef(false)

    useEffect(() =>{
        setTimeout(() => {
            isLoading.current = false
        }, 200)

    },[movies]
        
    );

    const UltimoElemento = (event) => {
        
        if (isLoading.current) return
        const{contentOffset , layoutMeasurement, contentSize} = event.nativeEvent
        const isEndReached = contentOffset.x + layoutMeasurement.width + 600 >= contentSize.width
        if(!isEndReached) return
        isLoading.current = true
        console.log("Cargar siguientes peliculas")
        loadNextPage && loadNextPage()
    }

    return (
        <View style={{height: 200}}>
            
            <FlatList
                horizontal
                data={movies}
                keyExtractor={(item) => item.id}
                showsHorizontalScrollIndicator={false}
                renderItem={({item}) => <MoviePoster id={item.id} poster={item.poster} smallPoster ></MoviePoster>}
                removeClippedSubviews
                getItemLayout={(data, index) => (
                { length: 110, offset: 110 * index, index }
                
    )
           
}
                onScroll = {UltimoElemento}
                
            />

        </View>
    )
}

export default MovieHorizontalList