import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TextInput } from 'react-native-web';

export default function App() {

  const [precoAlcool, setPrecoAlcool] = useState('')
  const [precoGasolina, setPrecoGasolina] = useState('')
  const [resultado, setResultado] = useState('')

  const calcularVantagem = () => {
    const stringAlcool = String(precoAlcool || '').replace(',','.')
    const stringGasolina = String(precoGasolina || '').replace(',','.')

    const alcool = parseFloat(stringAlcool)
    const gasolina = parseFloat(stringGasolina)

    console.log("Valores processados:", { precoAlcool, precoGasolina, alcool, gasolina });

    if(isNaN(alcool) || isNaN(gasolina) || gasolina === 0){
      setResultado("Por favor, preencha ambos os valores...")
      return;
    }

    const proporcao = alcool / gasolina

    if(proporcao < 0.7){
      setResultado("Abasteça com Alcool...")
      setPrecoAlcool('')
      setPrecoGasolina('')
    }else{
      setResultado("Abasteça com Gasolina...")
      setPrecoAlcool('')
      setPrecoGasolina('')
    }
  }

  return (
    <ScrollView>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Posto DevCombustivel</Text>
      <StatusBar style="auto" />
    </View>

    <View style={styles.card}>
      <Text style={styles.cardTitle}>Qual compensa mais?</Text>
      
      <Text style={styles.cardTitle}>Preço do Álcool</Text>
      <TextInput 
      placeholder='3.89'
      keyboardType='numeric'
      style={styles.input}
      value={precoAlcool}
      onChangeText={(texto) => setPrecoAlcool(texto)}
      />

      <Text style={styles.cardTitle}>Preço da Gasolina</Text>
      <TextInput 
      placeholder='5.59'
      keyboardType='numeric'
      style={styles.input}
      value={precoGasolina}
      onChangeText={(texto) => setPrecoGasolina(texto)}
      />

      <TouchableOpacity style={styles.botao} onPress={calcularVantagem}>
        <Text>Calcular Melhor Opção</Text>
      </TouchableOpacity>
    </View>

    {resultado ? (
      <View style={styles.resultadoContainer}>
        <Text style={styles.resultadoTexto}>{resultado}</Text>
      </View>
    ):null}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f4f4f9',
    alignItems: 'center',
    paddingTop:60,
    paddingBottom:20,
    justifyContent: 'center',
  },
  header:{
    backgroundColor:'#e67e22',
    width:'100%',
    padding:20,
    alignItems:'center',
    marginBottom:20
  },
  headerTitle:{
    color:'#fff',
    fontSize:22,
    fontWeight:'bold'
  },
  card:{
    backgroundColor:'#fff',
    width:'90%',
    borderRadius:10,
    padding:20,
    shadowColor:'#000',
    shadowOffset:{width:0,height:2},
    shadowOpacity:0.1,
    shadowRadius:5,
    elevation:3
  },
  cardTitle:{
    fontSize:18,
    fontWeight:'bold',
    marginBottom:15,
    textAlign:'center',
    color:'#333'
  },
  label:{
    fontSize:14,
    color:'#666',
    marginBottom:5,
    fontWeight:'600',
  },
  input:{
    borderWidth:1,
    borderColor:'#ddd',
    borderRadius:5,
    padding:10,
    marginBottom:15,
    fontSize:15,
    backgroundColor:'#fafafa'
  },
  botao:{
    backgroundColor:'#e67e22',
    padding:15,
    borderRadius:5,
    alignItems:'center',
    marginTop:10
  },
  botaoTexto:{
    color:'#fff',
    fontSize:16,
    fontWeight:'bold'
  },
  resultadoContainer:{
    marginTop:25,
    backgroundColor:'#2ecc71',
    padding:20,
    borderRadius:10,
    width:'90%',
    alignItems:'center'
  },
  resultadoTexto:{
    color:'#fff',
    fontSize:18,
    fontWeight:'bold',
    textAlign:'center'
  }
});