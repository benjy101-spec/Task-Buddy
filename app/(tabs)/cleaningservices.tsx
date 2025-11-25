import { View, StyleSheet, Button, ScrollView } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { useState } from 'react';

const services = [
  'House cleaning',
  'Laundry pickup',
  'Dishwashing',
  'Office space cleaning',
  'Sofa cleaning',
];

export default function CleaningServices() {
  const [orderMessage, setOrderMessage] = useState('');

  const handleOrder = (service: string) => {
    setOrderMessage(`Order placed for: ${service}`);
    console.log(`Order placed for: ${service}`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ThemedText type="title" style={styles.title}>Cleaning Services</ThemedText>

      {services.map((service) => (
        <View key={service} style={styles.serviceContainer}>
          <ThemedText>{service}</ThemedText>
          <Button title="Order" onPress={() => handleOrder(service)} />
        </View>
      ))}

      {orderMessage ? <ThemedText style={styles.orderMessage}>{orderMessage}</ThemedText> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flexGrow: 1,
    backgroundColor: 'white',
  },
  title: {
    marginBottom: 24,
  },
  serviceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    alignItems: 'center',
  },
  orderMessage: {
    marginTop: 20,
    fontStyle: 'italic',
    color: 'green',
  },
});
