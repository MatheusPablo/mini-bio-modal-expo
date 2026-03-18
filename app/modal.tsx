import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';

export default function ModalScreen() {
  return (
    <View style={styles.overlay}>
      <View style={styles.modalCard}>
        <Text style={styles.title}>Detalhes da mini-bio</Text>
        <Text style={styles.item}>- Estudando React Native e Expo Router.</Text>
        <Text style={styles.item}>- Interesse principal: desenvolvimento mobile.</Text>
        <Text style={styles.item}>- Foco atual: componentes, navegacao e UX.</Text>
        <Text style={styles.item}>- Objetivo: publicar apps com atualizacoes OTA.</Text>

        <Pressable style={styles.closeButton} onPress={() => router.back()}>
          <Text style={styles.closeButtonText}>Fechar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 420,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 14,
    color: '#111827',
  },
  item: {
    fontSize: 16,
    marginBottom: 8,
    color: '#1f2937',
  },
  closeButton: {
    marginTop: 18,
    backgroundColor: '#0f766e',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
