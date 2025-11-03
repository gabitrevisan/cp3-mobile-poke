// src/screens/PokemonDetailScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import axios from 'axios';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation-types';

interface PokemonDetails {
  name: string;
  weight: number;
  height: number;
  sprites: {
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
}

type PokemonDetailScreenRouteProp = RouteProp<
  RootStackParamList,
  'PokemonDetail'
>;

interface Props {
  route: PokemonDetailScreenRouteProp;
}

const FIAP_COLOR = '#E91C5D';

const PokemonDetailScreen: React.FC<Props> = ({ route }) => {
  const { pokemonUrl } = route.params;
  const [pokemonDetails, setPokemonDetails] = useState<PokemonDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(pokemonUrl)
      .then(response => {
        setPokemonDetails(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erro ao buscar detalhes: ", error);
        setLoading(false);
      });
  }, [pokemonUrl]);

  if (loading || !pokemonDetails) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color={FIAP_COLOR} />
      </View>
    );
  }

  const getTypes = () => {
    return pokemonDetails.types.map(typeInfo => typeInfo.type.name).join(', ');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.contentContainer}>
        <Text style={styles.name}>{pokemonDetails.name}</Text>
        
        <Image
          style={styles.image}
          source={{ uri: pokemonDetails.sprites.other['official-artwork'].front_default }}
        />
        
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Tipos:</Text>
          <Text style={styles.infoText}>{getTypes()}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Peso:</Text>
          <Text style={styles.infoText}>{pokemonDetails.weight / 10} kg</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Altura:</Text>
          <Text style={styles.infoText}>{pokemonDetails.height * 10} cm</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#333' },
  loadingContainer: { justifyContent: 'center', alignItems: 'center' },
  contentContainer: { alignItems: 'center', padding: 20 },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textTransform: 'capitalize',
    marginBottom: 20,
  },
  image: { width: 300, height: 300, marginBottom: 20 },
  infoBox: {
    backgroundColor: '#444',
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
    width: '90%',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: FIAP_COLOR,
  },
  infoText: {
    fontSize: 16,
    color: '#fff',
    marginTop: 5,
    textTransform: 'capitalize',
  },
});

export default PokemonDetailScreen;