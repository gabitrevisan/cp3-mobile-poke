// src/screens/LoginScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
// CORREÇÃO: Importado da biblioteca correta
import { SafeAreaView } from 'react-native-safe-area-context'; 
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation-types';

const FIAP_COLOR = '#E91C5D';

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;

interface Props {
  navigation: LoginScreenNavigationProp;
}

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  // Credenciais para o seu amigo
  const [email, setEmail] = useState('user@gmail.com'); 
  const [password, setPassword] = useState('pass123');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);

    // SIMULAÇÃO DE API
    setTimeout(() => {
      setLoading(false); 

      if (email === 'user@gmail.com' && password === 'pass123') {
        console.log('Login simulado com sucesso!');
        navigation.replace('PokemonList'); 
      } else {
        Alert.alert(
          'Erro de Login',
          'E-mail ou senha incorretos. Use as credenciais corretas.'
        );
      }
    }, 1000); 
  };

  return (
    // 'style' agora é uma prop válida
    <SafeAreaView style={styles.wrapper}>
      <View style={styles.container}>
        <Text style={styles.label}>E-mail:</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="seu@email.com"
          placeholderTextColor="#999"
        />
        <Text style={styles.label}>Senha:</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="Sua senha"
          placeholderTextColor="#999"
        />
        <View style={styles.buttonContainer}>
          {loading ? (
            <ActivityIndicator size="large" color={FIAP_COLOR} />
          ) : (
            <Button title="LOGIN" color={FIAP_COLOR} onPress={handleLogin} />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: '#333' },
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  label: { color: '#fff', fontSize: 16, marginBottom: 8 },
  input: {
    backgroundColor: '#555',
    color: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 5,
    fontSize: 16,
    marginBottom: 20,
  },
  buttonContainer: {
    marginTop: 20,
  },
});

export default LoginScreen;