import * as React from 'react';
import { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

interface User {
  id: number;
  name: string;
}

interface FetchState {
  loading: boolean;
  data: User[] | null;
  error: string | null;
}

const useFetch = (url: string): FetchState => {
  const [state, setState] = useState<FetchState>({ loading: true, data: null, error: null });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        const result = await response.json();
        setState({ loading: false, data: result, error: null });
      } catch (error) {
        setState({ loading: false, data: null, error: 'Failed to fetch data' });
      }
    };
    fetchData();
  }, [url]);

  return state;
};

const FetchScreen: React.FC = () => {
  const { loading, data, error } = useFetch('https://jsonplaceholder.typicode.com/users');

  return (
    <View style={styles.container}>
      {loading && <Text>Loading...</Text>}
      {error && <Text style={styles.error}>{error}</Text>}
      {data && (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.userItem}>
              <Text>{item.name}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  userItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  error: {
    color: 'red',
    fontSize: 16,
  },
});

export default FetchScreen;