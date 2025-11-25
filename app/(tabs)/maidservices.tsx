import { useState, JSX } from 'react';
import { View, StyleSheet, TextInput, Button, Text, ScrollView, Switch } from 'react-native';
import { ThemedText } from '@/components/themed-text';

const salaryRanges = [
  'Less than 1,000 ZMW',
  '1,000 - 3,000 ZMW',
  '3,000 - 5,000 ZMW',
  'More than 5,000 ZMW',
];

const houseSizes = [
  'One bedroom',
  'Two bedroom',
  'Three bedroom',
  'Four or more bedrooms',
];

export default function MaidServices() {
  const [name, setName] = useState('');
  const [occupation, setOccupation] = useState('');
  const [salaryRange, setSalaryRange] = useState(salaryRanges[0]);
  const [hasChildren, setHasChildren] = useState(false);
  const [childrenAge, setChildrenAge] = useState('');
  const [houseSize, setHouseSize] = useState(houseSizes[0]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!name) {
      alert('Please enter your name.');
      return;
    }
    if (!occupation) {
      alert('Please enter your occupation.');
      return;
    }
    if (hasChildren && !childrenAge) {
      alert('Please enter the age of your infant/children.');
      return;
    }
    setSubmitted(true);
    console.log('Maid Service Request:', {
      name,
      occupation,
      salaryRange,
      hasChildren,
      childrenAge: hasChildren ? childrenAge : 'N/A',
      houseSize,
    });
  };

  if (submitted) {
    return (
      <View style={styles.container}>
        <ThemedText type="title" style={styles.title}>Thank you for your request!</ThemedText>
        <ThemedText>We have received your maid service application.</ThemedText>
        <Button title="Submit another request" onPress={() => setSubmitted(false)} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ThemedText type="title" style={styles.title}>Maid Services Application</ThemedText>

      <ThemedText>Name</ThemedText>
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

      <ThemedText>Occupation</ThemedText>
      <TextInput
        style={styles.input}
        placeholder="Enter your occupation"
        value={occupation}
        onChangeText={setOccupation}
      />

      <ThemedText>Salary Range (ZMW)</ThemedText>
      {salaryRanges.map((range) => (
        <View key={range} style={styles.radioContainer}>
          <Text>{range}</Text>
          <Switch
            value={salaryRange === range}
            onValueChange={() => setSalaryRange(range)}
          />
        </View>
      ))}

      <View style={styles.switchContainer}>
        <ThemedText>Do you have an infant or children?</ThemedText>
        <Switch value={hasChildren} onValueChange={setHasChildren} />
      </View>

      {hasChildren && (
        <>
          <ThemedText>If yes, how old (years)?</ThemedText>
          <TextInput
            style={styles.input}
            placeholder="Age of infant/children"
            value={childrenAge}
            onChangeText={setChildrenAge}
            keyboardType="numeric"
          />
        </>
      )}

      <ThemedText>House Size</ThemedText>
      {houseSizes.map((size) => (
        <View key={size} style={styles.radioContainer}>
          <Text>{size}</Text>
          <Switch
            value={houseSize === size}
            onValueChange={() => setHouseSize(size)}
          />
        </View>
      ))}

      <Button title="Submit" onPress={handleSubmit} />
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
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginBottom: 16,
  },
  radioContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
});
