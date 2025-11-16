// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Menu1 from './Screen/Menu1';
import Mapa from './Screen/Mapa';
import ResultatMapa from './Screen/ResultatMapa';
import FinalNivell from './Screen/FinalNivell';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Menu1" // 👈 ara comença pel menú
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Menu1" component={Menu1} />
        <Stack.Screen name="Mapa" component={Mapa} />
        <Stack.Screen name="ResultatMapa" component={ResultatMapa} />
        <Stack.Screen name="FinalNivell" component={FinalNivell} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
