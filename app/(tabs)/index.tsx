import { useEffect, useState, JSX } from 'react';
import { View, StyleSheet, ActivityIndicator, TouchableOpacity, Text } from 'react-native';
import * as Location from 'expo-location';
import { ThemedText } from '@/components/themed-text';
import { Link } from 'expo-router';
import { FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';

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
    <View style={styles.container}>
      <ThemedText type="title" style={styles.title}>Welcome to TaskBuddy!</ThemedText>
      <ThemedText style={styles.locationText}>{locationText}</ThemedText>

      {loading && <ActivityIndicator size="large" color="#007AFF" />}

      <View style={styles.buttonsContainer}>
        <Link href="/(tabs)/maidservices" asChild>
          <TouchableOpacity style={styles.button}>
            <FontAwesome5 name="users" size={24} color="white" />
            <Text style={styles.buttonText}>Maid Services</Text>
          </TouchableOpacity>
        </Link>
        <Link href="/(tabs)/cleaningservices" asChild>
          <TouchableOpacity style={[styles.button, styles.cleaningButton]}>
            <MaterialCommunityIcons name="broom" size={24} color="white" />
            <Text style={styles.buttonText}>Cleaning Services</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16, backgroundColor: '#f0f8ff' },
  title: { marginBottom: 24, fontSize: 28, fontWeight: 'bold', color: '#333' },
  locationText: { fontSize: 16, marginBottom: 24, color: '#555' },
  buttonsContainer: { flexDirection: 'row', gap: 16, justifyContent: 'space-between', width: '80%' },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    gap: 10,
    flex: 1,
    justifyContent: 'center',
  },
  cleaningButton: { backgroundColor: '#34C759' },
  buttonText: { color: 'white', fontSize: 18, fontWeight: '600' },
});
