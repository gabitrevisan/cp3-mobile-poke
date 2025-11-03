// src/screens/HomeScreen.tsx
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
// CORREÇÃO: Importado da biblioteca correta
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation-types';

const FIAP_COLOR = '#E91C5D';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    // 'style' agora é uma prop válida
    <SafeAreaView style={styles.wrapper}>
      <View style={styles.container}>
        <Text style={styles.title}>Pokemon App CP3 Mobile</Text>
        <View style={styles.buttonContainer}>
          <Button
            title="ENTRAR"
            color={FIAP_COLOR}
            onPress={() => navigation.navigate('Login')}
          />
        </View>
        <View style={styles.buttonContainer}>
          <Button
            title="SOBRE"
            color={FIAP_COLOR}
            onPress={() => navigation.navigate('About')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#333',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 40,
  },
  buttonContainer: {
    width: '80%',
    marginVertical: 10,
  },
});

export default HomeScreen;