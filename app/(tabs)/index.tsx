import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import Input from '@/components/Input';
import Button from '@/components/Button';
import Message from '@/components/Message';
import LinkText from '@/components/LinkText';

const VALID_EMAIL = 'simon@galaxies.dev';
const VALID_PASSWORD = '12345678';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | null>(null);

  const handleLogin = () => {
    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
      setMessageType('success');
    } else {
      setMessageType('error');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Text style={styles.headerText}>Login App (Epsztein, Perez Rodriguez, Plat)</Text>
      </View>

      <View style={styles.form}>
        <Input
          placeholder="Correo electrónico"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Input
          placeholder="Contraseña"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Button label="INGRESAR" onPress={handleLogin} />

        <Message type={messageType} />

        <View style={styles.links}>
          <LinkText label="Olvidaste la clave?" onPress={() => {}} />
          <LinkText label="Crear Cuenta" onPress={() => {}} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  header: {
    backgroundColor: '#7C3AED',
    paddingTop: 60,
    paddingBottom: 20,
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  form: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  links: {
    marginTop: 8,
    alignItems: 'center',
  },
});