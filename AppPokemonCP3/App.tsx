// App.tsx
import 'react-native-gesture-handler'; // <-- IMPORTANTE: DEVE SER A PRIMEIRA LINHA
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Importe os tipos
import { RootStackParamList } from './src/navigation-types';

// Importe TODAS as telas
import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import AboutScreen from './src/screens/AboutScreen';
import PokemonListScreen from './src/screens/PokemonListScreen';
import PokemonDetailScreen from './src/screens/PokemonDetailScreen';

const Stack = createStackNavigator<RootStackParamList>();
const FIAP_COLOR = '#E91C5D'; // Cor padrão FIAP

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        // Mude a rota inicial para "Home"
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: FIAP_COLOR, // Cor da Navigation
          },
          headerTintColor: '#fff', 
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {/* Telas Novas */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }} // Tela de Home não tem header
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: 'Login' }}
        />
        <Stack.Screen
          name="About"
          component={AboutScreen}
          options={{ title: 'Sobre' }}
        />
        
        {/* Telas Antigas (agora protegidas) */}
        <Stack.Screen
          name="PokemonList"
          component={PokemonListScreen}
          options={{ title: 'Pokédex (CP3)', headerLeft: () => null }} // Remove o botão "voltar"
        />
        <Stack.Screen
          name="PokemonDetail"
          component={PokemonDetailScreen}
          options={{ title: 'Detalhes do Pokémon' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}