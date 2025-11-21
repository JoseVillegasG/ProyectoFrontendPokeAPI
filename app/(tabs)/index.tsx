import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#dd3257ff', dark: '#1D3D47' }}
      headerImage={
        <Image
          source="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK7TGpjUOELCTy7yYhnA6wUgnjrvQoojawhQ&s"
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Pokedex</ThemedText>
   
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
       
      
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
    

       
      </ThemedView>

  
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 150,
    width: 200,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
