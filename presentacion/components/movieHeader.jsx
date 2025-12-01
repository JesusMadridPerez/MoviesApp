import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ActivityIndicator, FlatList, Pressable, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { useCast } from '../hooks/useCast';



const MovieHeader = ({poster , originalTitle , title , rating , genres , overview , budget, id}) => {
    const {height} = useWindowDimensions();
    const altura = height * 0.7;
    const altura4 = height * 0.4;
    console.log("poster" + poster)
    const precioFormateado = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
    }).format(budget);
console.log(budget)

const {castQuery} = useCast(id)

if(castQuery.isLoading){
    return(
      <View style={{flex: 1, justifyContent: "center" , alignItems: 'center'}}>
        <Text>Espere por favor</Text>
        <ActivityIndicator color="purple" size={30}></ActivityIndicator>
      </View>

    );
  }

  console.log("id actores: " + castQuery.data.Movieid)
  console.log("poster actores: " , castQuery.data.cast[2])
  

  return (
    < >
      <LinearGradient
        colors={['rgba(0,0,0,0.05)' , 'rgba(0,0,0,0)']}
        start={[0,0]}
        style={{
          height: altura4,
          position: "absolute",
          zIndex: 1,
          width: '100%',
        }}
      />
      <View style={{
        position: "absolute",
        zIndex: 99,
        elevation: 9,
        top: 35,
        left: 10,
        
      }}>
      <Pressable onPress={() => {router.dismiss()}}>
        <Ionicons name='arrow-back' size={30} color={"white"}></Ionicons>
      </Pressable>
      </View>
      <ScrollView>
    <View style={{height: altura, }}>
      <View style={{flex: 1 , borderBottomLeftRadius: 25,
          borderBottomRightRadius: 25,
          overflow: 'hidden'
}}>
        <Image source={{uri: poster}} contentFit='cover' style={{flex: 1}}>
          
        </Image>
      </View>
    </View>
      <View style={{marginHorizontal: 10 , marginTop: 5}}>
        <Text style={{ fontWeight: "semibold", fontSize: 16}}>{originalTitle}</Text>
        <Text style={{ fontWeight: "bold", fontSize: 25}}>{title}</Text>
        <View style={{flexDirection: 'row'}}>
        <Text>{rating}</Text>
        <Text> - {genres.join(', ')}</Text>
        </View>
        <Text style={{fontWeight: 'bold', fontSize: 18, marginTop: 5}}>Sinopsis</Text>
        <Text style={{}}>{overview}</Text>
        <Text style={{fontWeight: 'bold', marginTop: 5, fontSize: 25}}>Presupuesto</Text>
        <Text style={{ fontSize: 18}}>{precioFormateado}</Text>
      </View>
      <View>
        <Text style={{fontWeight: "bold", marginLeft: 10, fontSize: 30, marginTop: 10}}>Actores</Text>
        <View style={{flex: 1}}>
            
            <FlatList
                horizontal
                data={castQuery.data.cast}
                keyExtractor={(item) => item.PersonId.toString()}
                showsHorizontalScrollIndicator={false}
                renderItem={({item}) => (
                  <Pressable>
                          <Image
                          source={item.poster ? {uri :  `https://image.tmdb.org/t/p/w500${item.poster}` }
            : require('../../imagenes/placeholderA.jpg')}
                          style={{
                              shadowColor: '#000',        
                              shadowOffset: { width: 0, height: 4 }, 
                              shadowOpacity: 0.3,          
                              shadowRadius: 10,
                              elevation: 8,
                              borderRadius: 24,            
                              width:  110,            
                              height:  160,            
                              backgroundColor: 'white',
                              marginHorizontal: 5,
                  
                          }}
                          
                          contentFit="cover"
                          />
                        <Text style={{fontWeight: "bold", marginLeft: 10, fontSize: 20, flexWrap : "wrap", maxWidth: 100}}>{item.nameActor}</Text>
                        <Text style={{ marginLeft: 10, fontSize: 14, flexWrap : "wrap", maxWidth: 100}}>{item.character}</Text>
                      </Pressable>
                )}
                removeClippedSubviews
                getItemLayout={(data, index) => (
                { length: 110, offset: 110 * index, index }
                
    )
           
}
                
                
            />

        </View>
      </View>
      <View style={{height: 50}}></View>
      </ScrollView>
    </>
  )
}

export default MovieHeader




