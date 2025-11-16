import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Alert,
} from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { useRoute, useNavigation } from '@react-navigation/native';
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import styles from '../Style/Style_Mapa';

export default function Mapa() {
  const route = useRoute();
  const navigation = useNavigation();
  const { nivell } = route.params || { nivell: 1 };

  const [preguntes, setPreguntes] = useState([]);
  const [preguntaActual, setPreguntaActual] = useState(0);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Estat del pop-up
  const [modalVisible, setModalVisible] = useState(false);
  const [resultat, setResultat] = useState(null);

  const mapRef = useRef(null); // 👈 per controlar el mapa del pop-up

  // 🔹 Carrega preguntes
  useEffect(() => {
    const fetchPreguntes = async () => {
      try {
        const q = query(collection(db, 'preguntes'), where('nivell', '==', nivell));
        const snapshot = await getDocs(q);
        const llista = [];
        snapshot.forEach((doc) => {
          llista.push({ id: doc.id, ...doc.data() });
        });
        setPreguntes(llista);
      } catch (error) {
        console.error('Error carregant preguntes:', error);
        Alert.alert('Error', 'Error al carregar les preguntes');
      } finally {
        setLoading(false);
      }
    };
    fetchPreguntes();
  }, [nivell]);

  const handleMapPress = (event) => {
    setSelectedLocation(event.nativeEvent.coordinate);
  };

  // 🔹 Calcula la distància (en km)
  const calcularDistancia = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const handleComprovar = async () => {
    if (!selectedLocation) {
      Alert.alert('Marca una ubicació', 'Fes doble toc al mapa per seleccionar una ubicació.');
      return;
    }

    const pregunta = preguntes[preguntaActual];
    if (!pregunta || typeof pregunta.lat !== 'number' || typeof pregunta.lng !== 'number') {
      Alert.alert('Error', 'Pregunta sense coordenades vàlides.');
      return;
    }

    try {
      const distancia = calcularDistancia(
        selectedLocation.latitude,
        selectedLocation.longitude,
        pregunta.lat,
        pregunta.lng
      );
      const puntuacio = Math.max(0, Math.round(100 - distancia * 5));

      await addDoc(collection(db, 'resultats'), {
        nivell,
        indexPregunta: preguntaActual,
        puntuacio,
        distancia,
        timestamp: new Date(),
      });

      setResultat({
        distancia: distancia.toFixed(2),
        puntuacio,
        resposta: { lat: pregunta.lat, lng: pregunta.lng },
        jugador: { lat: selectedLocation.latitude, lng: selectedLocation.longitude },
      });

      setModalVisible(true);
    } catch (error) {
      console.error('Error al comprovar:', error);
      Alert.alert('Error', 'No s’ha pogut comprovar la resposta.');
    }
  };

  const handleSeguent = () => {
    setModalVisible(false);
    if (preguntaActual + 1 < preguntes.length) {
      setPreguntaActual(preguntaActual + 1);
      setSelectedLocation(null);
    } else {
      navigation.navigate('FinalNivell', { nivell });
    }
  };

  // 👇 Centra el mapa del pop-up perquè mostri tots dos punts
  useEffect(() => {
    if (modalVisible && mapRef.current && resultat) {
      const coords = [
        { latitude: resultat.resposta.lat, longitude: resultat.resposta.lng },
        { latitude: resultat.jugador.lat, longitude: resultat.jugador.lng },
      ];
      setTimeout(() => {
        mapRef.current.fitToCoordinates(coords, {
          edgePadding: { top: 50, bottom: 50, left: 50, right: 50 },
          animated: true,
        });
      }, 300);
    }
  }, [modalVisible, resultat]);

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Carregant preguntes...</Text>
      </View>
    );
  }

  if (preguntes.length === 0) {
    return (
      <View style={styles.container}>
        <Text>No s'han trobat preguntes per aquest nivell.</Text>
      </View>
    );
  }

  const pregunta = preguntes[preguntaActual];

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Nivell {nivell}</Text>

      <View style={styles.questionBox}>
        <Text style={styles.questionNumber}>
          Pregunta {preguntaActual + 1} / {preguntes.length}
        </Text>
        <Text style={styles.questionText}>{pregunta.text}</Text>
      </View>

      <Text style={styles.instructions}>Doble toc per marcar ubicació.</Text>

      <MapView
  style={styles.map}
  initialRegion={{
    latitude: 41.7282,
    longitude: 1.8214,
    latitudeDelta: 10,
    longitudeDelta: 10,
  }}

  zoomEnabled={true}
  scrollEnabled={true}
  rotateEnabled={false}
  pitchEnabled={false}

  // ❌ Desactiva zoom amb doble tap
  zoomTapEnabled={false}

  // 👉 Això fa que "doble toc" passi aquí i no zooomi
  onPress={(event) => {
    if (event.nativeEvent.action === 'press') {
      // Simple tap
      return;
    }
    if (event.nativeEvent.action === 'longPress') {
      return;
    }
    // ❗ React Native Maps no té doble tap, així que fem servir onPress com a clic únic
  }}

  onDoublePress={handleMapPress} // només funciona a Android
>


        {selectedLocation && (
          <Marker coordinate={selectedLocation} title="La teva resposta" pinColor="blue" />
        )}
      </MapView>

      <TouchableOpacity style={styles.checkButton} onPress={handleComprovar}>
        <Text style={styles.checkButtonText}>Comprovar</Text>
      </TouchableOpacity>

      {/* 🔹 Modal amb mapa i línia */}
      {resultat && resultat.resposta && resultat.jugador && (
        <Modal
          visible={modalVisible}
          animationType="slide"
          transparent
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={popupStyles.overlay}>
            <View style={popupStyles.modalContainer}>
              <Text style={popupStyles.modalTitle}>Resultat</Text>

              <MapView
                ref={mapRef}
                style={popupStyles.modalMap}
                zoomEnabled={false}
                scrollEnabled={false}
              >
                <Marker
                  coordinate={{
                    latitude: resultat.resposta.lat,
                    longitude: resultat.resposta.lng,
                  }}
                  pinColor="red"
                  title="Resposta correcta"
                />
                <Marker
                  coordinate={{
                    latitude: resultat.jugador.lat,
                    longitude: resultat.jugador.lng,
                  }}
                  pinColor="blue"
                  title="La teva resposta"
                />
                <Polyline
                  coordinates={[
                    {
                      latitude: resultat.resposta.lat,
                      longitude: resultat.resposta.lng,
                    },
                    {
                      latitude: resultat.jugador.lat,
                      longitude: resultat.jugador.lng,
                    },
                  ]}
                  strokeColor="purple"
                  strokeWidth={3}
                  lineDashPattern={[6, 6]}
                />
              </MapView>

              <Text style={popupStyles.modalText}>
                Distància: {resultat.distancia} km
              </Text>
              <Text style={popupStyles.modalText}>
                Puntuació: {resultat.puntuacio} punts
              </Text>

              <TouchableOpacity style={popupStyles.nextButton} onPress={handleSeguent}>
                <Text style={popupStyles.nextButtonText}>Següent</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const popupStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    width: '85%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a237e',
    marginBottom: 10,
  },
  modalMap: {
    width: '100%',
    height: 220,
    borderRadius: 10,
    marginBottom: 15,
  },
  modalText: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
  nextButton: {
    backgroundColor: '#4caf50',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
    marginTop: 10,
  },
  nextButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
