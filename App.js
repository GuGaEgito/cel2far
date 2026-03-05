import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';

export default function App() {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState(null);
  const [erro, setErro] = useState('');

  function converter() {
    Keyboard.dismiss();

    const valorLimpo = celsius.trim().replace(',', '.');

    if (valorLimpo === '' || valorLimpo === '-') {
      setErro('Digite uma temperatura primeiro.');
      setFahrenheit(null);
      return;
    }

    const numero = parseFloat(valorLimpo);

    if (isNaN(numero)) {
      setErro('Valor invalido. Use apenas numeros.');
      setFahrenheit(null);
      return;
    }

    setErro('');
    const resultado = (numero * 1.8) + 32;
    setFahrenheit(resultado.toFixed(1));
  }

  function limpar() {
    setCelsius('');
    setFahrenheit(null);
    setErro('');
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#111" />

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.inner}
        >
          <View style={styles.header}>
            <Text style={styles.titulo}>Cel2Far</Text>
            <Text style={styles.subtitulo}>Conversor de temperatura</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Temperatura em Celsius</Text>
            <TextInput
              style={styles.input}
              value={celsius}
              onChangeText={(texto) => {
                setCelsius(texto);
                setErro('');
                if (fahrenheit !== null) setFahrenheit(null);
              }}
              placeholder="ex: 36,5"
              placeholderTextColor="#555"
              keyboardType="decimal-pad"
              returnKeyType="done"
              onSubmitEditing={converter}
              maxLength={10}
            />

            {erro !== '' && (
              <Text style={styles.erro}>{erro}</Text>
            )}

            <TouchableOpacity
              style={[styles.botao, celsius.trim() === '' && styles.botaoDesabilitado]}
              onPress={converter}
              activeOpacity={0.75}
            >
              <Text style={styles.botaoTexto}>Converter</Text>
            </TouchableOpacity>

            {fahrenheit !== null && (
              <View style={styles.resultado}>
                <Text style={styles.resultadoLabel}>Resultado</Text>
                <View style={styles.resultadoLinha}>
                  <View style={styles.resultadoBloco}>
                    <Text style={styles.resultadoValor}>{celsius.replace(',', '.')}</Text>
                    <Text style={styles.resultadoUnidade}>°C</Text>
                  </View>
                  <Text style={styles.seta}>→</Text>
                  <View style={styles.resultadoBloco}>
                    <Text style={[styles.resultadoValor, styles.destaque]}>{fahrenheit}</Text>
                    <Text style={[styles.resultadoUnidade, styles.destaqueUnidade]}>°F</Text>
                  </View>
                </View>

                <TouchableOpacity onPress={limpar} style={styles.limparBtn}>
                  <Text style={styles.limparTexto}>limpar</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          <View style={styles.rodape}>
            <Text style={styles.formula}>formula: F = (C x 1.8) + 32</Text>
          </View>
        </KeyboardAvoidingView>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111111',
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 72,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 40,
  },
  titulo: {
    fontSize: 36,
    fontWeight: '700',
    color: '#f0f0f0',
    letterSpacing: 1.5,
  },
  subtitulo: {
    fontSize: 13,
    color: '#555',
    marginTop: 4,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 24,
    borderWidth: 1,
    borderColor: '#252525',
  },
  label: {
    fontSize: 12,
    color: '#777',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  input: {
    backgroundColor: '#111',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 22,
    color: '#f0f0f0',
    fontWeight: '500',
  },
  erro: {
    marginTop: 8,
    fontSize: 12,
    color: '#cc5555',
  },
  botao: {
    marginTop: 20,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
  },
  botaoDesabilitado: {
    opacity: 0.35,
  },
  botaoTexto: {
    color: '#111',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  resultado: {
    marginTop: 28,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#252525',
  },
  resultadoLabel: {
    fontSize: 11,
    color: '#555',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 14,
  },
  resultadoLinha: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 16,
  },
  resultadoBloco: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  resultadoValor: {
    fontSize: 32,
    fontWeight: '700',
    color: '#888',
  },
  resultadoUnidade: {
    fontSize: 16,
    color: '#555',
    marginBottom: 4,
    fontWeight: '500',
  },
  seta: {
    fontSize: 20,
    color: '#444',
    marginBottom: 6,
  },
  destaque: {
    color: '#f0f0f0',
  },
  destaqueUnidade: {
    color: '#aaa',
  },
  limparBtn: {
    marginTop: 20,
    alignSelf: 'flex-start',
  },
  limparTexto: {
    fontSize: 13,
    color: '#555',
    textDecorationLine: 'underline',
  },
  rodape: {
    marginTop: 'auto',
    paddingTop: 24,
  },
  formula: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    fontStyle: 'italic',
    letterSpacing: 0.3,
  },
});
