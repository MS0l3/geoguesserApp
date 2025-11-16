import { StyleSheet, Dimensions } from 'react-native';
const { height } = Dimensions.get('window');

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f2f5fa',
  },

  container: {
    flex: 1,
    justifyContent: 'center', // 🔹 Centra verticalment tot
    alignItems: 'center',     // 🔹 Centra horitzontalment
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a237e',
    marginBottom: 20,
    textAlign: 'center',
  },

  resultsContainer: {
    width: '90%',
    height: height * 0.35, // 🔹 Fa la llista més petita i controlada
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 25,
  },

  scrollContainer: {
    flex: 1,
  },

  scrollContent: {
    alignItems: 'center',
    paddingBottom: 10,
  },

  resultBox: {
    width: '95%',
    backgroundColor: '#e3e7f1',
    borderRadius: 12,
    padding: 12,
    marginVertical: 5,
    alignItems: 'center',
  },

  resultText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#283593',
  },

  scoreText: {
    fontSize: 16,
    color: '#1a237e',
    marginTop: 4,
  },

  noResults: {
    fontSize: 16,
    color: '#777',
    marginTop: 20,
    textAlign: 'center',
  },

  footer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  totalScore: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0d47a1',
    marginBottom: 20,
  },

  buttonNext: {
    backgroundColor: '#4caf50',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 12,
  },

  buttonMenu: {
    backgroundColor: '#2196f3',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
