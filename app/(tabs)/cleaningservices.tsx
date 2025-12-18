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

interface CleaningService {
  id: string;
  name: string;
  icon: string;
  description: string;
  basePrice: number;
}

const CLEANING_SERVICES: CleaningService[] = [
  {
    id: 'sofa-cleaning',
    name: 'Sofa Cleaning',
    icon: 'couch',
    description: 'Deep cleaning of sofas, cushions, and upholstery using professional equipment.',
    basePrice: 80
  },
  {
    id: 'dish-washing',
    name: 'Dish Washing',
    icon: 'silverware-clean',
    description: 'Thorough washing and sanitizing of all dishes, pots, and kitchen utensils.',
    basePrice: 35
  },
  {
    id: 'laundry-ironing',
    name: 'Laundry & Ironing',
    icon: 'tshirt-crew',
    description: 'Complete laundry service including washing, drying, folding, and ironing.',
    basePrice: 40
  },
  {
    id: 'office-cleaning',
    name: 'Office Cleaning',
    icon: 'office-building',
    description: 'Professional cleaning for offices, desks, and common areas.',
    basePrice: 60
  },
  {
    id: 'carpet-cleaning',
    name: 'Carpet Cleaning',
    icon: 'broom',
    description: 'Deep carpet cleaning and stain removal using steam cleaning technology.',
    basePrice: 100
  },
  {
    id: 'window-cleaning',
    name: 'Window Cleaning',
    icon: 'weather-sunny',
    description: 'Interior and exterior window cleaning for streak-free, crystal clear results.',
    basePrice: 50
  }
];

export default function CleaningServices() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    preferredDate: '',
    preferredTime: '',
    specialInstructions: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (selectedServices.length === 0) {
      Alert.alert('Error', 'Please select at least one cleaning service.');
      return;
    }
    if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.preferredDate || !formData.preferredTime) {
      Alert.alert('Error', 'Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setSelectedServices([]);
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        preferredDate: '',
        preferredTime: '',
        specialInstructions: ''
      });
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 2000);
  };

  const totalPrice = selectedServices.reduce((total, serviceId) => {
    const service = CLEANING_SERVICES.find(s => s.id === serviceId);
    return total + (service?.basePrice || 0);
  }, 0);

  if (isSubmitted) {
    return (
      <View style={styles.successContainer}>
        <View style={styles.successCard}>
          <View style={styles.checkIcon}>
            <FontAwesome5 name="check" size={32} color="white" />
          </View>
          <ThemedText type="title" style={styles.successTitle}>Application Submitted!</ThemedText>
          <Text style={styles.successText}>We&apos;ll contact you soon to schedule your cleaning services.</Text>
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

      <ThemedText type="title" style={styles.mainTitle}>Cleaning Services</ThemedText>
      <Text style={styles.subtitle}>Professional cleaning solutions for your home and office</Text>

      {/* Service Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Services</Text>
        <View style={styles.servicesGrid}>
          {CLEANING_SERVICES.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={[
                styles.serviceCard,
                selectedServices.includes(service.id) && styles.serviceCardSelected
              ]}
              onPress={() => handleServiceToggle(service.id)}
            >
              <View style={[
                styles.serviceIcon,
                selectedServices.includes(service.id) && styles.serviceIconSelected
              ]}>
                <MaterialCommunityIcons
                  name={service.icon as any}
                  size={24}
                  color={selectedServices.includes(service.id) ? 'white' : '#666'}
                />
              </View>
              <Text style={[
                styles.serviceName,
                selectedServices.includes(service.id) && styles.serviceNameSelected
              ]}>
                {service.name}
              </Text>
              <Text style={styles.serviceDescription}>{service.description}</Text>
              <Text style={styles.servicePrice}>ZMW{service.basePrice}</Text>
              <View style={[
                styles.checkbox,
                selectedServices.includes(service.id) && styles.checkboxSelected
              ]}>
                {selectedServices.includes(service.id) && (
                  <FontAwesome5 name="check" size={12} color="white" />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
        {selectedServices.length > 0 && (
          <View style={styles.totalContainer}>
            <Text style={styles.totalText}>Total Estimated Cost:</Text>
            <Text style={styles.totalPrice}>ZMW{totalPrice}</Text>
          </View>
        )}
      </View>

      {/* Contact Information */}
      <View style={styles.formSection}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Full Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            value={formData.name}
            onChangeText={(value) => handleInputChange('name', value)}
          />
        </View>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Email *</Text>
          <TextInput
            style={styles.input}
            placeholder="your@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={formData.email}
            onChangeText={(value) => handleInputChange('email', value)}
          />
        </View>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Phone Number *</Text>
          <TextInput
            style={styles.input}
            placeholder="(555) 123-4567"
            keyboardType="phone-pad"
            value={formData.phone}
            onChangeText={(value) => handleInputChange('phone', value)}
          />
        </View>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Service Address *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your address"
            value={formData.address}
            onChangeText={(value) => handleInputChange('address', value)}
          />
        </View>
      </View>

      {/* Scheduling */}
      <View style={styles.formSection}>
        <Text style={styles.sectionTitle}>Preferred Schedule</Text>
        <View style={styles.formRow}>
          <View style={styles.formGroupHalf}>
            <Text style={styles.label}>Preferred Date *</Text>
            <TextInput
              style={styles.input}
              placeholder="YYYY-MM-DD"
              value={formData.preferredDate}
              onChangeText={(value) => handleInputChange('preferredDate', value)}
            />
          </View>
          <View style={styles.formGroupHalf}>
            <Text style={styles.label}>Preferred Time *</Text>
            <TextInput
              style={styles.input}
              placeholder="Morning/Afternoon/Evening"
              value={formData.preferredTime}
              onChangeText={(value) => handleInputChange('preferredTime', value)}
            />
          </View>
        </View>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Special Instructions</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="Any special instructions or requirements..."
            multiline
            numberOfLines={4}
            value={formData.specialInstructions}
            onChangeText={(value) => handleInputChange('specialInstructions', value)}
          />
        </View>
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        style={[
          styles.submitButton,
          (isSubmitting || selectedServices.length === 0) && styles.submitButtonDisabled
        ]}
        onPress={handleSubmit}
        disabled={isSubmitting || selectedServices.length === 0}
      >
        {isSubmitting ? (
          <View style={styles.submitContent}>
            <ActivityIndicator color="white" />
            <Text style={styles.submitText}>Submitting...</Text>
          </View>
        ) : (
          <Text style={styles.submitText}>
            Book Services ({selectedServices.length} selected)
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const { width } = Dimensions.get('window');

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
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceCard: {
    width: (width - 72) / 2,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  serviceCardSelected: {
    borderColor: '#3b82f6',
    backgroundColor: '#eff6ff',
  },
  serviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  serviceIconSelected: {
    backgroundColor: '#3b82f6',
  },
  serviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  serviceNameSelected: {
    color: '#1e40af',
  },
  serviceDescription: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 8,
    lineHeight: 16,
  },
  servicePrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 8,
  },
  checkbox: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#cbd5e1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    marginTop: 16,
  },
  totalText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#059669',
  },
  formSection: {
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
  formGroup: {
    marginBottom: 16,
  },
  formRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  formGroupHalf: {
    width: (width - 72) / 2,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#f9fafb',
    color: '#111827',
  },
  textarea: {
    height: 80,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#3b82f6',
    marginHorizontal: 16,
    marginBottom: 32,
    borderRadius: 12,
    paddingVertical: 16,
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
    gap: 8,
  },
  submitText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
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
});
