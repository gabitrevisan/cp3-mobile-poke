// src/screens/PokemonListScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation-types';

interface Pokemon {
  name: string;
  url: string;
}

type PokemonListScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'PokemonList'
>;

interface Props {
  navigation: PokemonListScreenNavigationProp;
}

const FIAP_COLOR = '#E91C5D';

const PokemonListScreen: React.FC<Props> = ({ navigation }) => {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://pokeapi.co/api/v2/pokemon?limit=30')
      .then(response => {
        setPokemonList(response.data.results);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erro ao buscar lista: ", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color={FIAP_COLOR} />
      </View>
    );
  }

  const renderItem = ({ item }: { item: Pokemon }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => navigation.navigate('PokemonDetail', { pokemonUrl: item.url })}
    >
      <Text style={styles.itemText}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={pokemonList}
        renderItem={renderItem}
        keyExtractor={(item) => item.name}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#333' },
  loadingContainer: { justifyContent: 'center', alignItems: 'center' },
  itemContainer: {
    backgroundColor: '#444',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: FIAP_COLOR,
  },
  itemText: {
    fontSize: 18,
    color: '#fff',
    textTransform: 'capitalize',
  },
});

export default PokemonListScreen;