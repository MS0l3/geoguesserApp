import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e6f0ff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#003366',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#00509e',
    marginBottom: 40,
  },
  levelContainer: {
    width: '100%',
    alignItems: 'center',
    gap: 20,
  },
  levelButton: {
    width: '80%',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  levelUnlocked: {
    backgroundColor: '#0e4c93ff',
  },
  levelLocked: {
    backgroundColor: '#A9A9A9',
  },
  levelText: {
    fontSize: 20,
    color: 'white',
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    fontSize: 14,
    color: '#777',
  },
});
