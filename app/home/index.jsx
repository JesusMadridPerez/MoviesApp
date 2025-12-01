import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import MovieHorizontalList from '../../core/actions/movies/movieHorizontalList';
import MainSlideShow from '../../presentacion/components/mainSlideShow';
import { useMovies } from '../../presentacion/hooks/useMovies';


const HomeScreen = () => {

    const {nowPlayingQuery , popularQuery , topRatedQuery , upcomingQuery} = useMovies();
        //console.log("popularQuery: " + popularQuery.data)
        if(nowPlayingQuery.isLoading){
        return(
            <View style={styles.cargando}>
                <ActivityIndicator color='purple' size={30}></ActivityIndicator>
            </View>
        );
    }

    

    return(
        <ScrollView style={{flex:1,} }>
            <SafeAreaProvider>
                <SafeAreaView>
                    

                    <Text style={styles.titulos}>MoviesApp</Text>
                    <MainSlideShow movies={nowPlayingQuery.data}></MainSlideShow>
                    <Text style={styles.titulos} >Populares</Text>
                    <MovieHorizontalList movies={popularQuery.data?.pages.flat()} loadNextPage={popularQuery.fetchNextPage}></MovieHorizontalList>
                    <Text style={styles.titulos}>Mejor calificadas</Text>
                    <MovieHorizontalList movies={topRatedQuery.data?.pages.flat()} loadNextPage={topRatedQuery.fetchNextPage}></MovieHorizontalList>
                    <Text style={styles.titulos}>Proximamente</Text>
                    <MovieHorizontalList movies={upcomingQuery.data?.pages.flat()} loadNextPage={upcomingQuery.fetchNextPage}></MovieHorizontalList>
                </SafeAreaView>
            </SafeAreaProvider>
        </ScrollView>

    );

}

const styles = StyleSheet.create({
    cargando:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    titulos:{
        paddingLeft: 10,
        fontWeight: "bold",
        fontSize: 20,
        height: 30,
    },
})

export default HomeScreen