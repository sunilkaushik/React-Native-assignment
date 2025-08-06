import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import CounterScreen from './screens/CounterScreen';
import GreetingScreen from './screens/GreetingScreen';
import ToggleVisibilityScreen from './screens/ToggleVisibilityScreen';
import TimerScreen from './screens/TimerScreen';
import InputHandlingScreen from './screens/InputHandlingScreen';
import TodoListScreen from './screens/TodoListScreen';
import CardGridScreen from './screens/CardGridScreen';
import MemoizedScreen from './screens/MemoizedScreen';
import FetchScreen from './screens/FetchScreen';
import DarkModeScreen from './screens/DarkModeScreen';

export type RootStackParamList = {
  Home: undefined;
  Counter: undefined;
  Greeting: undefined;
  ToggleVisibility: undefined;
  Timer: undefined;
  InputHandling: undefined;
  TodoList: undefined;
  CardGrid: undefined;
  Memoized: undefined;
  Fetch: undefined;
  DarkMode: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Assignment Home' }} />
        <Stack.Screen name="Counter" component={CounterScreen} options={{ title: 'Counter App' }} />
        <Stack.Screen name="Greeting" component={GreetingScreen} options={{ title: 'Greeting Cards' }} />
        <Stack.Screen name="ToggleVisibility" component={ToggleVisibilityScreen} options={{ title: 'Toggle Visibility' }} />
        <Stack.Screen name="Timer" component={TimerScreen} options={{ title: 'Timer' }} />
        <Stack.Screen name="InputHandling" component={InputHandlingScreen} options={{ title: 'Input Handling' }} />
        <Stack.Screen name="TodoList" component={TodoListScreen} options={{ title: 'Todo List' }} />
        <Stack.Screen name="CardGrid" component={CardGridScreen} options={{ title: 'Card Grid' }} />
        <Stack.Screen name="Memoized" component={MemoizedScreen} options={{ title: 'Memoized Component' }} />
        <Stack.Screen name="Fetch" component={FetchScreen} options={{ title: 'Fetch Users' }} />
        <Stack.Screen name="DarkMode" component={DarkModeScreen} options={{ title: 'Dark Mode Toggle' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;