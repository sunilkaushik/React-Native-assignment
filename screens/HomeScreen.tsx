import * as React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>React Native Assignments</Text>
      <View style={styles.buttonContainer}>
        <Button title="1. Counter App" onPress={() => navigation.navigate('Counter')} />
        <Button title="2. Greeting Cards" onPress={() => navigation.navigate('Greeting')} />
        <Button title="3. Toggle Visibility" onPress={() => navigation.navigate('ToggleVisibility')} />
        <Button title="4. Timer" onPress={() => navigation.navigate('Timer')} />
        <Button title="5. Input Handling" onPress={() => navigation.navigate('InputHandling')} />
        <Button title="6. Todo List" onPress={() => navigation.navigate('TodoList')} />
        <Button title="7. Card Grid" onPress={() => navigation.navigate('CardGrid')} />
        <Button title="8. Memoized Component" onPress={() => navigation.navigate('Memoized')} />
        <Button title="9. Fetch Users" onPress={() => navigation.navigate('Fetch')} />
        <Button title="10. Dark Mode Toggle" onPress={() => navigation.navigate('DarkMode')} />
      </View>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  buttonContainer: {
    width: '100%',
    gap: 10,
  },
});

export default HomeScreen;