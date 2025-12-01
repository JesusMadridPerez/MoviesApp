import * as NavigationBar from 'expo-navigation-bar';
import { Redirect } from 'expo-router';
import { useEffect } from 'react';


const MoviesApp = () => {
  useEffect(() => {
      NavigationBar.setBackgroundColorAsync('#000000');
    NavigationBar.setButtonStyleAsync('dark'); // íconos claros
    NavigationBar.setVisibilityAsync('visible')
    },[]);
    
  return (
    <Redirect href={'/home'}></Redirect>
  )
}

export default MoviesApp