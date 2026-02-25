import React, { useEffect, useState } from "react";
import {
  View, Text, StyleSheet, ActivityIndicator, TextInput, Button
} from "react-native";
import axios from "axios";

const API_KEY = "EBQ8P5YDFZDMSMCY"; 

export default function App() {
  const [symbol, setSymbol] = useState("AAPL");
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(false);
 
  const fetchGlobalQuote = async () => {
    if (!symbol) return;
    setLoading(true);
   
    // Log para ver a URL que estamos chamando agora
    const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`;
    console.log("Chamando endpoint de pobre:", url);
 
    try {
      const response = await axios.get(url);
      console.log("Resposta da API:", response.data);
 
      const quote = response.data["Global Quote"];
     
      if (quote && Object.keys(quote).length > 0) {
        // O Global Quote retorna um objeto único, não uma lista
        setStockData({
          price: quote["05. price"],
          open: quote["02. open"],
          high: quote["03. high"],
          low: quote["04. low"],
          change: quote["10. change percent"],
          lastDay: quote["07. latest trading day"]
        });
      } else {
        console.warn("Nada encontrado. Verifique se o código da ação está certo ou se a API bloqueou.");
        setStockData(null);
      }
    } catch (error) {
      console.error("Erro na requisição:", error);
    }
    setLoading(false);
  };
 
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bolsa de Valores (Free Mode)</Text>
     
      <TextInput
        style={styles.input}
        placeholder="Ex: AAPL, TSLA, PETR4.SA"
        value={symbol}
        onChangeText={setSymbol}
      />
 
      <Button title="PESQUISAR" onPress={fetchGlobalQuote} />
 
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 20 }} />
      ) : stockData ? (
        <View style={styles.card}>
          <Text style={styles.symbolText}>{symbol.toUpperCase()}</Text>
          <Text style={styles.price}>R$ {stockData.price}</Text>
          <View style={styles.details}>
            <Text>Abertura: {stockData.open}</Text>
            <Text>Máxima: {stockData.high}</Text>
            <Text>Mínima: {stockData.low}</Text>
            <Text style={{ color: stockData.change.includes('-') ? 'red' : 'green' }}>
              Variação: {stockData.change}
            </Text>
            <Text style={styles.date}>Data: {stockData.lastDay}</Text>
          </View>
        </View>
      ) : (
        <Text style={{ marginTop: 20, textAlign: 'center' }}>Pesquise uma ação para ver os dados.</Text>
      )}
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5", // Cor do material [cite: 92]
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 24, // Tamanho do material [cite: 93]
    fontWeight: "bold", // Peso do material [cite: 94]
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc", // Cor da borda [cite: 103, 122]
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    marginTop: 20,
    borderRadius: 10,
    elevation: 3, // Sombras do material [cite: 105, 159]
    alignItems: 'center'
  },
  symbolText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 32,
    color: '#2e7d32',
    fontWeight: 'bold',
    marginVertical: 10
  },
  details: {
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginTop: 10
  }
});
 