import React from 'react';
import { Text, StyleSheet } from 'react-native';

interface MessageProps {
  type: 'success' | 'error' | null;
}

export default function Message({ type }: MessageProps) {
  if (!type) return null;

  const isSuccess = type === 'success';

  return (
    <Text style={[styles.message, isSuccess ? styles.success : styles.error]}>
      {isSuccess ? '¡Bienvenido!' : 'Error: correo o contraseña incorrectos'}
    </Text>
  );
}

const styles = StyleSheet.create({
  message: {
    marginTop: 16,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  success: {
    color: '#16a34a',
  },
  error: {
    color: '#dc2626',
  },
});