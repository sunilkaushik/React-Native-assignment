import * as React from 'react';
import { useState, memo } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

interface ChildProps {
  text: string;
}

const ChildComponent: React.FC<ChildProps> = memo(({ text }) => {
  console.log('ChildComponent rendered');
  return (
    <View style={styles.childContainer}>
      <Text style={styles.childText}>{text}</Text>
    </View>
  );
});

const MemoizedScreen: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  const [text, setText] = useState<string>('');

  return (
    <View style={styles.container}>
      <Text style={styles.count}>Count: {count}</Text>
      <Button title="Increment Count" onPress={() => setCount(count + 1)} />
      <TextInput
        style={styles.input}
        placeholder="Enter text"
        value={text}
        onChangeText={setText}
      />
      <ChildComponent text={text} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  count: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    width: '80%',
    marginVertical: 10,
  },
  childContainer: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  childText: {
    fontSize: 16,
  },
});

export default MemoizedScreen;