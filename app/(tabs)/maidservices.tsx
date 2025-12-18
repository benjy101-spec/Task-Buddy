import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Text,
  Dimensions,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { Link } from 'expo-router';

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter your name.');
      return;
    }
    if (!occupation.trim()) {
      Alert.alert('Error', 'Please enter your occupation.');
      return;
    }
    if (hasChildren && !childrenAge.trim()) {
      Alert.alert('Error', 'Please enter the age of your infant/children.');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setName('');
      setOccupation('');
      setSalaryRange(salaryRanges[0]);
      setHasChildren(false);
      setChildrenAge('');
      setHouseSize(houseSizes[0]);
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <View style={styles.successContainer}>
        <View style={styles.successCard}>
          <View style={styles.checkIcon}>
            <FontAwesome5 name="check" size={32} color="white" />
          </View>
          <ThemedText type="title" style={styles.successTitle}>Application Submitted!</ThemedText>
          <Text style={styles.successText}>We&apos;ll contact you soon to discuss maid service opportunities.</Text>
          <Link href="/(tabs)" asChild>
            <TouchableOpacity style={styles.backButton}>
              <Text style={styles.backButtonText}>Back to Home</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <TouchableOpacity style={styles.backButtonSmall}>
        <Link href="/(tabs)" asChild>
          <FontAwesome5 name="arrow-left" size={20} color="#333" />
        </Link>
      </TouchableOpacity>

      <ThemedText type="title" style={styles.mainTitle}>Maid Services</ThemedText>
      <Text style={styles.subtitle}>Find the perfect maid service for your home</Text>

      {/* Personal Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Information</Text>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Full Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            value={name}
            onChangeText={setName}
          />
        </View>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Occupation *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your occupation"
            value={occupation}
            onChangeText={setOccupation}
          />
        </View>
      </View>

      {/* Salary Preferences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Salary Range (ZMW)</Text>
        <View style={styles.optionsGrid}>
          {salaryRanges.map((range) => (
            <TouchableOpacity
              key={range}
              style={[
                styles.optionCard,
                salaryRange === range && styles.optionCardSelected
              ]}
              onPress={() => setSalaryRange(range)}
            >
              <Text style={[
                styles.optionText,
                salaryRange === range && styles.optionTextSelected
              ]}>
                {range}
              </Text>
              {salaryRange === range && (
                <View style={styles.checkIconSmall}>
                  <FontAwesome5 name="check" size={12} color="white" />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Family Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Family Information</Text>
        <TouchableOpacity
          style={[
            styles.toggleCard,
            hasChildren && styles.toggleCardSelected
          ]}
          onPress={() => setHasChildren(!hasChildren)}
        >
          <MaterialCommunityIcons
            name="baby-face-outline"
            size={24}
            color={hasChildren ? 'white' : '#666'}
          />
          <Text style={[
            styles.toggleText,
            hasChildren && styles.toggleTextSelected
          ]}>
            Do you have an infant or children?
          </Text>
          <View style={[
            styles.toggleSwitch,
            hasChildren && styles.toggleSwitchSelected
          ]}>
            <View style={[
              styles.toggleIndicator,
              hasChildren && styles.toggleIndicatorSelected
            ]} />
          </View>
        </TouchableOpacity>

        {hasChildren && (
          <View style={styles.formGroup}>
            <Text style={styles.label}>Children&apos;s Age (years) *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter age"
              value={childrenAge}
              onChangeText={setChildrenAge}
              keyboardType="numeric"
            />
          </View>
        )}
      </View>

      {/* House Details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>House Size</Text>
        <View style={styles.optionsGrid}>
          {houseSizes.map((size) => (
            <TouchableOpacity
              key={size}
              style={[
                styles.optionCard,
                houseSize === size && styles.optionCardSelected
              ]}
              onPress={() => setHouseSize(size)}
            >
              <MaterialCommunityIcons
                name="home-outline"
                size={20}
                color={houseSize === size ? 'white' : '#666'}
                style={styles.optionIcon}
              />
              <Text style={[
                styles.optionText,
                houseSize === size && styles.optionTextSelected
              ]}>
                {size}
              </Text>
              {houseSize === size && (
                <View style={styles.checkIconSmall}>
                  <FontAwesome5 name="check" size={12} color="white" />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        style={[
          styles.submitButton,
          isSubmitting && styles.submitButtonDisabled
        ]}
        onPress={handleSubmit}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <View style={styles.submitContent}>
            <ActivityIndicator color="white" />
            <Text style={styles.submitText}>Submitting...</Text>
          </View>
        ) : (
          <Text style={styles.submitText}>Submit Application</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  backButtonSmall: {
    padding: 16,
    paddingBottom: 8,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  title: {
    marginBottom: 24,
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
  successContainer: {
    flex: 1,
    backgroundColor: '#f0f9ff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  successCard: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    width: '100%',
    maxWidth: 400,
  },
  checkIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#065f46',
    marginBottom: 8,
  },
  successText: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 12,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  section: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#1f2937',
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  optionCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  optionCardSelected: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
    textAlign: 'center',
  },
  optionTextSelected: {
    color: 'white',
  },
  optionIcon: {
    marginBottom: 8,
  },
  checkIconSmall: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  toggleCard: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toggleCardSelected: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  toggleText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
    flex: 1,
    marginLeft: 12,
  },
  toggleTextSelected: {
    color: 'white',
  },
  toggleSwitch: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#d1d5db',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleSwitchSelected: {
    backgroundColor: '#dbeafe',
  },
  toggleIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
    transform: [{ translateX: 0 }],
  },
  toggleIndicatorSelected: {
    transform: [{ translateX: 22 }],
  },
  submitButton: {
    backgroundColor: '#3b82f6',
    marginHorizontal: 16,
    marginBottom: 32,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  submitButtonDisabled: {
    backgroundColor: '#9ca3af',
    shadowOpacity: 0,
    elevation: 0,
  },
  submitContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  submitText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
