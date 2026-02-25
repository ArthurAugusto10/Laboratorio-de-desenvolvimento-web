import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';

export default function App() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');

  const calcularIMC = () => {
    const p = parseFloat(peso.replace(',', '.'));
    const a = parseFloat(altura.replace(',', '.'));

    if (p > 0 && a > 0) {
      const valorImc = p / (a * a);
      setImc(valorImc.toFixed(2));

      if (valorImc < 18.5) setClassificacao('ABAIXO DO PESO');
      else if (valorImc < 25) setClassificacao('PESO NORMAL');
      else if (valorImc < 30) setClassificacao('SOBREPESO');
      else setClassificacao('OBESIDADE CRÍTICA');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <Text style={styles.glitchTitle}>NEURAL_IMC_v1.0</Text>

      <View style={styles.scanLine} />

      <View style={styles.inputCard}>
        <Text style={styles.label}>[ PESO_KG ]</Text>
        <TextInput
          style={styles.input}
          placeholder="00.0"
          placeholderTextColor="#00ff41"
          keyboardType="numeric"
          value={peso}
          onChangeText={setPeso}
        />

        <Text style={styles.label}>[ ALTURA_M ]</Text>
        <TextInput
          style={styles.input}
          placeholder="0.00"
          placeholderTextColor="#00ff41"
          keyboardType="numeric"
          value={altura}
          onChangeText={setAltura}
        />

        <TouchableOpacity style={styles.cyberButton} onPress={calcularIMC}>
          <Text style={styles.buttonText}>EXECUTAR_SCAN</Text>
        </TouchableOpacity>
      </View>

      {imc && (
        <View style={styles.resultCard}>
          <Text style={styles.resultValue}>{imc}</Text>
          <Text style={styles.resultLabel}>STATUS: {classificacao}</Text>
          <View style={styles.decorBar} />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d0208', // Fundo preto profundo
    padding: 20,
    justifyContent: 'center',
  },
  glitchTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#00ff41', // Verde Matrix/Cyber
    textAlign: 'center',
    textShadowColor: '#ff003c',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
    marginBottom: 40,
    letterSpacing: 2,
  },
  scanLine: {
    height: 2,
    backgroundColor: '#00ff41',
    opacity: 0.3,
    width: '100%',
    marginBottom: 20,
  },
  inputCard: {
    borderWidth: 2,
    borderColor: '#00ff41',
    padding: 20,
    backgroundColor: 'rgba(0, 255, 65, 0.05)',
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 20,
  },
  label: {
    color: '#00ff41',
    fontSize: 14,
    marginBottom: 5,
    fontFamily: 'monospace',
  },
  input: {
    height: 50,
    borderColor: '#00ff41',
    borderBottomWidth: 2,
    color: '#00ff41',
    marginBottom: 25,
    fontSize: 20,
    paddingHorizontal: 10,
    fontFamily: 'monospace',
  },
  cyberButton: {
    backgroundColor: '#ff003c', // Vermelho Neon
    padding: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fff',
    shadowColor: '#ff003c',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 3,
  },
  resultCard: {
    marginTop: 30,
    borderWidth: 1,
    borderColor: '#00ecff', // Azul Cyan
    padding: 20,
    backgroundColor: 'rgba(0, 236, 255, 0.1)',
    alignItems: 'center',
  },
  resultValue: {
    fontSize: 48,
    color: '#00ecff',
    fontWeight: 'bold',
    textShadowColor: '#00ecff',
    textShadowRadius: 15,
  },
  resultLabel: {
    color: '#fff',
    fontSize: 18,
    marginTop: 10,
    fontFamily: 'monospace',
  },
  decorBar: {
    height: 4,
    width: '60%',
    backgroundColor: '#00ecff',
    marginTop: 15,
  }
});