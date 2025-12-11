import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    color: '#000',
  },
});

export default function App(): React.ReactElement {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>City Doctors Mobile App</Text>
    </View>
  );
}
