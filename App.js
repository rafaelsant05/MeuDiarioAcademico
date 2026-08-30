// App.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Switch,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  APP_TITLE,
  INPUT_PLACEHOLDER,
  BUTTON_LABEL,
  LIST_TITLE,
  SWITCH_LABEL,
} from './labels';

const disciplinasFixas = [
  { id: '1', nome: 'Programação para Dispositivos Móveis' },
  { id: '2', nome: 'Banco de Dados II' },
  { id: '3', nome: 'Engenharia de Software' },
  { id: '4', nome: 'Redes de Computadores' },
];

export default function App() {
  const [novaDisciplina, setNovaDisciplina] = useState('');
  const [apenasObrigatorias, setApenasObrigatorias] = useState(false);
  const [pressionado, setPressionado] = useState(false);

  function handleAdicionar() {
    setNovaDisciplina('');
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{APP_TITLE}</Text>
        </View>

        <View style={styles.formRow}>
          <TextInput
            style={styles.input}
            placeholder={INPUT_PLACEHOLDER}
            value={novaDisciplina}
            onChangeText={setNovaDisciplina}
          />

          <Pressable
            style={[styles.button, pressionado && styles.buttonPressed]}
            onPressIn={() => setPressionado(true)}
            onPressOut={() => setPressionado(false)}
            onPress={handleAdicionar}
          >
            <Text style={styles.buttonText}>{BUTTON_LABEL}</Text>
          </Pressable>
        </View>

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>{SWITCH_LABEL}</Text>
          <Switch
            value={apenasObrigatorias}
            onValueChange={setApenasObrigatorias}
          />
        </View>

        <Text style={styles.listTitle}>{LIST_TITLE}</Text>

        <View style={styles.list}>
          {disciplinasFixas.map((disciplina) => (
            <View key={disciplina.id} style={styles.listItem}>
              <Text style={styles.listItemText}>{disciplina.nome}</Text>
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2E2E3A',
  },
  formRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  input: {
    width: '70%',
    borderWidth: 1,
    borderColor: '#C4C9D4',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    fontSize: 15,
  },
  button: {
    width: '28%',
    backgroundColor: '#4A6CF7',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    backgroundColor: '#33499E',
    opacity: 0.85,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  switchLabel: {
    fontSize: 14,
    color: '#4B4B57',
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#2E2E3A',
  },
  list: {
    flex: 1,
  },
  listItem: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  listItemText: {
    fontSize: 15,
    color: '#2E2E3A',
  },
});