import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from "react-native";
import { useNavigation } from '@react-navigation/native';
import styles from '../Style/Style_Menu1';

export default function Menu1() {
  const navigation = useNavigation();

  const [nivell2Unlocked, setNivell2Unlocked] = useState(false);
  const [nivell3Unlocked, setNivell3Unlocked] = useState(false);

  useEffect(() => {
    const carregarEstat = async () => {
      const n2 = await AsyncStorage.getItem("nivell_2_desbloquejat");
      const n3 = await AsyncStorage.getItem("nivell_3_desbloquejat");
      setNivell2Unlocked(n2 === "true");
      setNivell3Unlocked(n3 === "true");
    };
    carregarEstat();
  }, []);

  const handlePlay = (nivell) => {
    navigation.navigate('Mapa', { nivell });
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>GeoQuest 🌍</Text>
      <Text style={styles.subtitle}>Selecciona un nivell</Text>

      <View style={styles.levelContainer}>

        {/* NIVELL 1 */}
        <TouchableOpacity
          style={[styles.levelButton, styles.levelUnlocked]}
          onPress={() => handlePlay(1)}
        >
          <Text style={styles.levelText}>Nivell 1</Text>
        </TouchableOpacity>

        {/* NIVELL 2 */}
        <TouchableOpacity
          style={[styles.levelButton, nivell2Unlocked ? styles.levelUnlocked : styles.levelLocked]}
          disabled={!nivell2Unlocked}
          onPress={() => handlePlay(2)}
        >
          <Text style={styles.levelText}>
            {nivell2Unlocked ? "Nivell 2" : "🔒 Nivell 2"}
          </Text>
        </TouchableOpacity>

        {/* NIVELL 3 */}
        <TouchableOpacity
          style={[styles.levelButton, nivell3Unlocked ? styles.levelUnlocked : styles.levelLocked]}
          disabled={!nivell3Unlocked}
          onPress={() => handlePlay(3)}
        >
          <Text style={styles.levelText}>
            {nivell3Unlocked ? "Nivell 3" : "🔒 Nivell 3"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
  style={{
    marginTop: 30,
    padding: 15,
    backgroundColor: "#0e4c93ff",
    borderRadius: 10,
  }}
  onPress={() => {
    Alert.alert(
      "Reiniciar nivells",
      "Segur que vols reiniciar els nivells? Açò els tornarà a bloquejar.",
      [
        { text: "Cancel·lar", style: "cancel" },
        {
          text: "Reiniciar",
          style: "destructive",
          onPress: async () => {
            // Bloquem nivells a l’AsyncStorage
            await AsyncStorage.setItem("nivell_2_desbloquejat", "false");
            await AsyncStorage.setItem("nivell_3_desbloquejat", "false");

            // Actualitzem l'estat del component
            setNivell2Unlocked(false);
            setNivell3Unlocked(false);

            Alert.alert("Nivells reiniciats", "Els nivells 2 i 3 han estat bloquejats.");
          },
        },
      ]
    );
  }}
>
  <Text style={{ color: "white", textAlign: "center", fontSize: 16, fontWeight: "bold" }}>
    Reiniciar nivells
  </Text>
</TouchableOpacity>



      </View>
    </View>
  );
}
