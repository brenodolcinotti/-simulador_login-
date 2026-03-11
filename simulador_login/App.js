import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Alert, Button} from 'react-native';
import { useState } from 'react';

export default function App() {

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function entrar() {
    Alert.alert(
      "Login enviado"
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Sistema de Login</Text>
      <StatusBar style="auto" />

      <TextInput
      style={styles.input}
      placeholder='Digite seu E-mail'
      keyboardType="email-address"
      autoCapitalize='none'
      value={email}
      onChangeText={setEmail}
      />

      <TextInput
      style={styles.input}
      placeholder='Digite sua Senha'
      secureTextEntry={true}
      value={senha}
      onChangeText={setSenha}
      />

      <Button
      style={styles.botao}
      title='entrar'
      onPress={entrar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25
  },

  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#333'
  },

  input: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd'
  },

  botao: {
    width: '100%',
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10
  }
});