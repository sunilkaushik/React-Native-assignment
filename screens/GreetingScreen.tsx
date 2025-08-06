import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface GreetingCardProps {
  name: string;
  message: string;
}

const GreetingCard: React.FC<GreetingCardProps> = ({ name, message }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const GreetingScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <GreetingCard name="Sunil" message="Welcome there" />
      <GreetingCard name="Kaushik" message="Welcome here" />
      <GreetingCard name="iOS" message="welcome nowhere" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 10,
  },
  card: {
    backgroundColor: '#f0f0f0',
    padding: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  message: {
    fontSize: 16,
  },
});

export default GreetingScreen;