import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { collection, getDocs, query, where, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from '../Style/Style_FinalNivell';

export default function FinalNivell() {
  const navigation = useNavigation();
  const route = useRoute();
  const { nivell } = route.params || { nivell: 1 };

  const [resultats, setResultats] = useState([]);
  const [puntuacioTotal, setPuntuacioTotal] = useState(0);

  const MINIMA_PUNTUACIO = 250;

  useEffect(() => {
    const carregarResultats = async () => {
      const q = query(collection(db, 'resultats'), where('nivell', '==', nivell));
      const snapshot = await getDocs(q);
      const dades = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setResultats(dades);

      const total = dades.reduce((acc, r) => acc + (r.puntuacio || 0), 0);
      setPuntuacioTotal(total);
    };
    carregarResultats();
  }, [nivell]);

  const esborrarResultatsNivell = async () => {
    const q = query(collection(db, 'resultats'), where('nivell', '==', nivell));
    const snapshot = await getDocs(q);
    for (const d of snapshot.docs) await deleteDoc(d.ref);
  };

  const handleSeguentNivell = async () => {
    if (puntuacioTotal < MINIMA_PUNTUACIO) {
      alert(`Necessites ${MINIMA_PUNTUACIO} punts per desbloquejar el següent nivell.`);
      return;
    }

    await AsyncStorage.setItem(`nivell_${nivell + 1}_desbloquejat`, "true");
    await esborrarResultatsNivell();
    navigation.navigate("Mapa", { nivell: nivell + 1 });
  };

  const handleTornarMenu = async () => {
    await esborrarResultatsNivell();
    navigation.navigate("Menu1");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar hidden />

      <View style={styles.container}>
        <Text style={styles.title}>Resultats Nivell {nivell}</Text>

        <View style={styles.resultsContainer}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            {resultats.map((r, i) => (
              <View key={i} style={styles.resultBox}>
                <Text style={styles.resultText}>Pregunta {i + 1}</Text>
                <Text style={styles.scoreText}>{r.puntuacio} punts</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.footer}>
  <Text style={styles.totalScore}>Total: {puntuacioTotal} punts</Text>

  {/* ❗️ Només mostrem el botó Següent si NO és l’últim nivell */}
  {nivell < 3 && (
    <TouchableOpacity style={styles.buttonNext} onPress={handleSeguentNivell}>
      <Text style={styles.buttonText}>Següent Nivell →</Text>
    </TouchableOpacity>
  )}

  <TouchableOpacity style={styles.buttonMenu} onPress={handleTornarMenu}>
    <Text style={styles.buttonText}>Tornar al menú</Text>
  </TouchableOpacity>
</View>

      </View>
    </SafeAreaView>
  );
}
