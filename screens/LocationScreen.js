import { View, Text, Button, Alert, StyleSheet } from 'react-native';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { useState } from 'react';

// Bildirimlerin uygulama açıkken de görünmesi için gerekli ayar
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function LocationScreen() {
  const [coords, setCoords] = useState(null);

  const getLocation = async () => {
    // 1. Konum İzni İste
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Konum izni gerekli', 'Konumunuzu almak için izin vermelisiniz.');
      return;
    }

    // 2. Konumu Al
    const location = await Location.getCurrentPositionAsync({});
    setCoords(location.coords);

    // 3. Bildirim İzni İste ve Bildirim Gönder
    const { status: notifStatus } = await Notifications.requestPermissionsAsync();
    
    if (notifStatus === 'granted') {
        await Notifications.scheduleNotificationAsync({
            content: {
                title: 'Konum Alındı 📍',
                body: `Enlem: ${location.coords.latitude}, Boylam: ${location.coords.longitude}`,
            },
            trigger: null, // Hemen gönder
        });
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Mevcut Konumu Al" onPress={getLocation} />
      
      {coords && (
        <View style={styles.infoContainer}>
          <Text style={styles.text}>Enlem: {coords.latitude}</Text>
          <Text style={styles.text}>Boylam: {coords.longitude}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
    padding: 20,
    justifyContent: 'center',
  },
  infoContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
  },
  text: {
    fontSize: 16,
    marginBottom: 5,
  }
});