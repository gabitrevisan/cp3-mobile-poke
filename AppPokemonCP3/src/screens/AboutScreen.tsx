// src/screens/AboutScreen.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
// CORREÇÃO: Importado da biblioteca correta
import { SafeAreaView } from 'react-native-safe-area-context';

const AboutScreen: React.FC = () => {
  return (
    // 'style' agora é uma prop válida
    <SafeAreaView style={styles.wrapper}>
      <View style={styles.container}>
        <Text style={styles.text}>Breno Silva</Text>
        <Text style={styles.text}>Rm99275 | 3espx</Text>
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
  },
  text: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 5,
  },
});

export default AboutScreen;