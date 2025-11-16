import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { useNavigation, useRoute } from '@react-navigation/native';
import styles from '../Style/Style_Mapa';

export default function ResultatMapa() {
  const navigation = useNavigation();
  const route = useRoute();
  const { userLocation, correctLocation, puntuacio, nivell, indexPregunta, preguntesData } =
    route.params;

  const seguentPregunta = () => {
    const nextIndex = indexPregunta + 1;

    if (nextIndex < preguntesData.length) {
      navigation.replace('Mapa', { nivell, indexPregunta: nextIndex });
    } else {
      navigation.replace('FinalNivell', { nivell }); // 👈 nou destí
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nivell {nivell}</Text>

      <View style={styles.questionBox}>
        <Text style={styles.questionText}>{puntuacio}/1000 Punts</Text>
      </View>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: correctLocation.latitude,
          longitude: correctLocation.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Marker coordinate={userLocation} pinColor="blue" title="La teva resposta" />
        <Marker coordinate={correctLocation} pinColor="red" title="Ubicació correcta" />
        <Polyline coordinates={[userLocation, correctLocation]} strokeWidth={2} strokeColor="purple" />
      </MapView>

      <TouchableOpacity style={styles.checkButton} onPress={seguentPregunta}>
        <Text style={styles.checkButtonText}>Següent Pregunta</Text>
      </TouchableOpacity>
    </View>
  );
}
