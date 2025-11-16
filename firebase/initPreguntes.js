import { db } from './firebase.js';
import { collection, addDoc } from 'firebase/firestore';

const preguntes = [
  { text: "On es troba la Torre Eiffel?", lat: 48.8584, lng: 2.2945, nivell: 1 },
  { text: "On és la ciutat de Madrid?", lat: 40.4168, lng: -3.7038, nivell: 1 },
  { text: "On està situada la ciutat de Roma?", lat: 41.9028, lng: 12.4964, nivell: 1 },
  { text: "On es troba Berlín?", lat: 52.5200, lng: 13.4050, nivell: 1 },
  { text: "On és Londres?", lat: 51.5072, lng: -0.1276, nivell: 1 },
  { text: "On és la cascada del Niàgara?", lat: 43.0962, lng: -79.0377, nivell: 2 },
  { text: "On es troba la Gran Muralla Xinesa?", lat: 40.4319, lng: 116.5704, nivell: 2 },
  { text: "On és la ciutat del Caire?", lat: 30.0444, lng: 31.2357, nivell: 2 },
  { text: "On és Nova York?", lat: 40.7128, lng: -74.0060, nivell: 2 },
  { text: "On és Rio de Janeiro?", lat: -22.9068, lng: -43.1729, nivell: 2 },
  { text: "On es troba la muntanya Everest?", lat: 27.9881, lng: 86.9250, nivell: 3 },
  { text: "On és el desert del Sàhara?", lat: 23.4162, lng: 25.6628, nivell: 3 },
  { text: "On és l'Amazones?", lat: -3.4653, lng: -62.2159, nivell: 3 },
  { text: "On és l'Antàrtida?", lat: -82.8628, lng: 135.0000, nivell: 3 },
  { text: "On és el Mont Kilimanjaro?", lat: -3.0674, lng: 37.3556, nivell: 3 },
];

(async () => {
  for (const p of preguntes) {
    await addDoc(collection(db, "preguntes"), p);
    console.log(`✅ Afegida: ${p.text}`);
  }
  console.log("🎉 Totes les preguntes afegides!");
})();
