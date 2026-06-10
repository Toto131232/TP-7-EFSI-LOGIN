import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';

interface LinkTextProps {
  label: string;
  onPress?: () => void;
}

export default function LinkText({ label, onPress }: LinkTextProps) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 14,
    color: '#444',
    marginTop: 10,
    textAlign: 'center',
  },
});