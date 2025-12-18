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

      {/* Floating Action Cards */}
      <View style={styles.floatingCardsSection}>
        <View style={styles.cardsGrid}>
          <Link href="/(tabs)/cleaningservices" asChild>
            <TouchableOpacity style={styles.floatingCard}>
              <View style={styles.cardIcon}>
                <MaterialCommunityIcons name="broom" size={32} color="#3b82f6" />
              </View>
              <Text style={styles.cardTitle}>Cleaning Services</Text>
              <Text style={styles.cardDescription}>Apply for specialized cleaning services</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/(tabs)/maidservices" asChild>
            <TouchableOpacity style={styles.floatingCard}>
              <View style={styles.cardIcon}>
                <FontAwesome5 name="users" size={32} color="#8b5cf6" />
              </View>
              <Text style={styles.cardTitle}>Hire a Maid</Text>
              <Text style={styles.cardDescription}>Post requirements and find the perfect maid</Text>
            </TouchableOpacity>
          </Link>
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
  // Floating Cards Section
  floatingCardsSection: {
    padding: 20,
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  floatingCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    width: (Dimensions.get('window').width - 56) / 2, // Two cards per row with padding
  },
  cardIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#f3f4f6',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20,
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
