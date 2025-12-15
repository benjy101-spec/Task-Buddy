import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, TouchableOpacity, Text, ScrollView, Dimensions } from 'react-native';
import * as Location from 'expo-location';
import { ThemedText } from '@/components/themed-text';
import { Link } from 'expo-router';
import { FontAwesome5, MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        setLoading(false);
        return;
      }

      try {
        let location = await Location.getCurrentPositionAsync({});
        setLocation(location);
      } catch (error) {
        setErrorMsg('Failed to get location');
      }
      setLoading(false);
    })();
  }, []);

  let locationText = 'Loading location...';
  if (errorMsg) {
    locationText = errorMsg;
  } else if (location) {
    const { latitude, longitude } = location.coords;
    locationText = `Latitude: ${latitude.toFixed(4)}, Longitude: ${longitude.toFixed(4)}`;
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <View style={styles.heroContent}>
          <Ionicons name="home-outline" size={48} color="#3b82f6" style={styles.heroIcon} />
          <ThemedText type="title" style={styles.heroTitle}>Welcome to TaskBuddy</ThemedText>
          <Text style={styles.heroSubtitle}>Your trusted partner for home services</Text>
        </View>
      </View>

      {/* Location Section */}
      <View style={styles.locationSection}>
        <View style={styles.locationCard}>
          <Ionicons name="location-outline" size={24} color="#64748b" />
          <View style={styles.locationContent}>
            <Text style={styles.locationLabel}>Your Location</Text>
            {loading ? (
              <View style={styles.locationLoading}>
                <ActivityIndicator size="small" color="#3b82f6" />
                <Text style={styles.locationText}>Getting your location...</Text>
              </View>
            ) : (
              <Text style={styles.locationText}>
                {errorMsg ? errorMsg : locationText}
              </Text>
            )}
          </View>
        </View>
      </View>

      {/* Services Section */}
      <View style={styles.servicesSection}>
        <Text style={styles.sectionTitle}>Our Services</Text>
        <Text style={styles.sectionSubtitle}>Choose the service you need</Text>

        <View style={styles.servicesGrid}>
          <Link href="/(tabs)/maidservices" asChild>
            <TouchableOpacity style={[styles.serviceCard, styles.maidCard]}>
              <View style={styles.serviceIcon}>
                <FontAwesome5 name="users" size={32} color="white" />
              </View>
              <View style={styles.serviceContent}>
                <Text style={styles.serviceTitle}>Maid Services</Text>
                <Text style={styles.serviceDescription}>Professional cleaning and household help</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="white" />
            </TouchableOpacity>
          </Link>

          <Link href="/(tabs)/cleaningservices" asChild>
            <TouchableOpacity style={[styles.serviceCard, styles.cleaningCard]}>
              <View style={styles.serviceIcon}>
                <MaterialCommunityIcons name="broom" size={32} color="white" />
              </View>
              <View style={styles.serviceContent}>
                <Text style={styles.serviceTitle}>Cleaning Services</Text>
                <Text style={styles.serviceDescription}>Deep cleaning for your home or office</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="white" />
            </TouchableOpacity>
          </Link>

          <TouchableOpacity style={[styles.serviceCard, styles.comingSoonCard]}>
            <View style={styles.serviceIcon}>
              <MaterialCommunityIcons name="hammer-wrench" size={32} color="#64748b" />
            </View>
            <View style={styles.serviceContent}>
              <Text style={styles.comingSoonTitle}>Handyman Services</Text>
              <Text style={styles.comingSoonDescription}>Repairs and maintenance coming soon</Text>
            </View>
            <Ionicons name="time-outline" size={24} color="#64748b" />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.serviceCard, styles.comingSoonCard]}>
            <View style={styles.serviceIcon}>
              <MaterialCommunityIcons name="car" size={32} color="#64748b" />
            </View>
            <View style={styles.serviceContent}>
              <Text style={styles.comingSoonTitle}>Car Services</Text>
              <Text style={styles.comingSoonDescription}>Vehicle maintenance and detailing</Text>
            </View>
            <Ionicons name="time-outline" size={24} color="#64748b" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Features Section */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>Why Choose TaskBuddy?</Text>

        <View style={styles.featuresGrid}>
          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="shield-checkmark-outline" size={28} color="#10b981" />
            </View>
            <Text style={styles.featureTitle}>Verified Professionals</Text>
            <Text style={styles.featureDescription}>All our service providers are background checked and verified</Text>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="time-outline" size={28} color="#f59e0b" />
            </View>
            <Text style={styles.featureTitle}>Flexible Scheduling</Text>
            <Text style={styles.featureDescription}>Book services at your convenience, 24/7 availability</Text>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="cash-outline" size={28} color="#8b5cf6" />
            </View>
            <Text style={styles.featureTitle}>Competitive Pricing</Text>
            <Text style={styles.featureDescription}>Transparent pricing with no hidden fees</Text>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="star-outline" size={28} color="#ef4444" />
            </View>
            <Text style={styles.featureTitle}>Quality Guarantee</Text>
            <Text style={styles.featureDescription}>100% satisfaction guarantee on all services</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  // Hero Section
  heroSection: {
    backgroundColor: 'white',
    paddingVertical: 60,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  heroContent: {
    alignItems: 'center',
  },
  heroIcon: {
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 18,
    color: '#64748b',
    textAlign: 'center',
  },
  // Location Section
  locationSection: {
    padding: 20,
  },
  locationCard: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  locationContent: {
    flex: 1,
    marginLeft: 12,
  },
  locationLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  locationLoading: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 14,
    color: '#6b7280',
  },
  // Services Section
  servicesSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 24,
  },
  servicesGrid: {
    gap: 16,
  },
  serviceCard: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  maidCard: {
    backgroundColor: '#3b82f6',
  },
  cleaningCard: {
    backgroundColor: '#10b981',
  },
  comingSoonCard: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  serviceIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  serviceContent: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  comingSoonTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  comingSoonDescription: {
    fontSize: 14,
    color: '#64748b',
  },
  // Features Section
  featuresSection: {
    padding: 20,
    paddingBottom: 40,
  },
  featuresGrid: {
    gap: 16,
  },
  featureCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20,
  },
});
