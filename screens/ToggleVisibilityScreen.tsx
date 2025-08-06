import * as React from 'react';
import { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const ToggleVisibilityScreen: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  return (
    <View style={styles.container}>
      <Button
        title={isVisible ? 'Hide Details' : 'Show Details'}
        onPress={() => setIsVisible(!isVisible)}
      />
      {isVisible && (
        <Text style={styles.text}>
          react assignment.
        </Text>
      )}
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
  text: {
    marginTop: 20,
    fontSize: 16,
    textAlign: 'center',
  },
});

export default ToggleVisibilityScreen;