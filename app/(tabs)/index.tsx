import React, { useMemo, useState } from 'react';
import {
  Alert,
  Button,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View
} from 'react-native';

// Instale com: npx expo install @react-native-picker/picker
import { Picker } from '@react-native-picker/picker';
// Instale com: npx expo install @react-native-community/slider
import Slider from '@react-native-community/slider';

// --- Definições de Tipos (TypeScript) ---
interface ClienteData {
  nome: string;
  idade: number;
  sexo: string;
  limite: number;
  isEstudante: boolean;
}

// Constantes
const LIMITE_MINIMO = 500;
const LIMITE_MAXIMO = 5000;
const PASSO_SLIDER = 100;

// --- Definição dos Temas ---
const lightColors = {
  background: '#f8f9fa',
  text: '#343a40',
  inputBackground: '#ffffff',
  inputBorder: '#ced4da',
  label: '#495057',
  accent: '#007bff',
  cardBackground: '#e6f2ff',
  cardBorder: '#007bff',
  switchContainer: '#e9ecef',
};

const darkColors = {
  background: '#121212',
  text: '#e0e0e0',
  inputBackground: '#1e1e1e',
  inputBorder: '#444444',
  label: '#bbbbbb',
  accent: '#90caf9', // Azul mais claro para o modo escuro
  cardBackground: '#282828',
  cardBorder: '#90caf9',
  switchContainer: '#2c2c2c',
};

export default function Page() {
  // Estado para controlar o tema: true = Escuro, false = Claro
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  
  // Seleciona o tema baseado no estado
  const colors = isDarkMode ? darkColors : lightColors;

  // 1. Estados para o Formulário
  const [nome, setNome] = useState<string>('');
  const [idade, setIdade] = useState<string>('');
  const [sexo, setSexo] = useState<string>('Masculino');
  const [limite, setLimite] = useState<number>(LIMITE_MINIMO);
  const [isEstudante, setIsEstudante] = useState<boolean>(false);
  const [dadosExibidos, setDadosExibidos] = useState<ClienteData | null>(null);

  // Função para lidar com a validação e o cadastro
  const handleCadastro = () => {
    const idadeNumerica = Number(idade);

    if (nome.trim() === '' || idade.trim() === '' || sexo === null) {
      Alert.alert('Erro no Cadastro', 'Por favor, preencha todos os campos obrigatórios.', [{ text: 'OK', style: 'cancel' }]);
      setDadosExibidos(null);
      return;
    }

    if (isNaN(idadeNumerica) || idadeNumerica <= 0 || !Number.isInteger(idadeNumerica)) {
      Alert.alert('Erro no Cadastro', 'A Idade deve ser um número inteiro válido.', [{ text: 'OK', style: 'cancel' }]);
      setDadosExibidos(null);
      return;
    }

    const novoCliente: ClienteData = {
      nome: nome,
      idade: idadeNumerica,
      sexo: sexo,
      limite: limite,
      isEstudante: isEstudante,
    };

    const mensagemAlerta = `
      Cadastro Realizado com Sucesso!

      Nome: ${novoCliente.nome}
      Idade: ${novoCliente.idade} anos
      Sexo: ${novoCliente.sexo}
      Limite: R$ ${novoCliente.limite.toFixed(2)}
      Estudante: ${novoCliente.isEstudante ? 'Sim' : 'Não'}
    `;

    Alert.alert('Sucesso!', mensagemAlerta);
    setDadosExibidos(novoCliente);
  };
  
  // Use useMemo para criar os estilos dinamicamente e evitar recálculos desnecessários
  const dynamicStyles = useMemo(() => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingTop: Platform.OS === 'android' ? 30 : 0,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 30,
      textAlign: 'center',
      color: colors.text,
    },
    label: {
      fontSize: 16,
      fontWeight: '600',
      marginTop: 15,
      marginBottom: 5,
      color: colors.label,
    },
    input: {
      height: 40,
      borderColor: colors.inputBorder,
      borderWidth: 1,
      borderRadius: 8,
      paddingHorizontal: 10,
      backgroundColor: colors.inputBackground,
      color: colors.text, // Cor do texto digitado
    },
    pickerContainer: {
      borderColor: colors.inputBorder,
      borderWidth: 1,
      borderRadius: 8,
      overflow: 'hidden',
      backgroundColor: colors.inputBackground,
      marginBottom: 10,
    },
    picker: {
      height: 50,
      width: '100%',
      color: colors.text, // Cor do texto do Picker
    },
    switchContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 10,
      marginBottom: 20,
      paddingVertical: 10,
      paddingHorizontal: 5,
      backgroundColor: colors.switchContainer,
      borderRadius: 8,
    },
    labelSwitch: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.label,
    },
    dadosContainer: {
      borderWidth: 1,
      borderColor: colors.cardBorder,
      borderRadius: 8,
      padding: 15,
      backgroundColor: colors.cardBackground,
    },
    dadosTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 10,
      color: colors.accent,
    },
    dadosText: {
      fontSize: 14,
      marginBottom: 5,
      color: colors.text,
    },
    // Adiciona o estilo para o botão de tema
    themeSwitchContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 10,
      marginBottom: 10,
    },
  }), [colors]); // Recria os estilos apenas se o objeto 'colors' mudar
  

  return (
    <ScrollView style={dynamicStyles.container} contentContainerStyle={localStyles.contentContainer}>
      
      {/* NOVO: SWITCH para Mudar o Tema */}
      <View style={dynamicStyles.themeSwitchContainer}>
        <Text style={dynamicStyles.labelSwitch}>
          Modo {isDarkMode ? 'Escuro' : 'Claro'}
        </Text>
        <Switch
          onValueChange={setIsDarkMode}
          value={isDarkMode}
          trackColor={{ false: '#767577', true: colors.accent }}
          thumbColor={isDarkMode ? colors.accent : '#f4f3f4'}
        />
      </View>
      {/* Fim do NOVO Switch */}

      <Text style={dynamicStyles.title}>Cadastro Bancário</Text>

      {/* 1. Nome (TextInput) */}
      <Text style={dynamicStyles.label}>Nome:</Text>
      <TextInput
        style={dynamicStyles.input}
        placeholder="Digite seu nome completo"
        placeholderTextColor={isDarkMode ? '#888' : '#999'}
        value={nome}
        onChangeText={setNome}
      />

      {/* 1. Idade (TextInput Numérico) */}
      <Text style={dynamicStyles.label}>Idade:</Text>
      <TextInput
        style={dynamicStyles.input}
        placeholder="Digite sua idade"
        placeholderTextColor={isDarkMode ? '#888' : '#999'}
        keyboardType="numeric"
        value={idade}
        onChangeText={setIdade}
      />

      {/* 1. Sexo (Picker) */}
      <Text style={dynamicStyles.label}>Sexo:</Text>
      <View style={dynamicStyles.pickerContainer}>
        <Picker
          selectedValue={sexo}
          style={dynamicStyles.picker}
          onValueChange={(itemValue: string) => setSexo(itemValue)}
          // Propriedade color no Android pode ajudar a cor do texto do item
          itemStyle={isDarkMode ? { color: darkColors.text } : {}} 
        >
          <Picker.Item label="Masculino" value="Masculino" />
          <Picker.Item label="Feminino" value="Feminino" />
          <Picker.Item label="Outro / Prefiro não informar" value="Outro" />
        </Picker>
      </View>

      {/* 1. Limite Inicial da Conta (Slider) */}
      <Text style={dynamicStyles.label}>
        Limite Inicial: R$ {limite.toFixed(2)}
      </Text>
      <Slider
        style={localStyles.slider}
        minimumValue={LIMITE_MINIMO}
        maximumValue={LIMITE_MAXIMO}
        step={PASSO_SLIDER}
        value={limite}
        onValueChange={(value: number) => setLimite(value)}
        minimumTrackTintColor={colors.accent}
        maximumTrackTintColor={isDarkMode ? '#333' : '#d3d3d3'}
        thumbTintColor={colors.accent}
      />
      <View style={localStyles.sliderLimits}>
        <Text style={{ color: colors.text }}>R$ {LIMITE_MINIMO}</Text>
        <Text style={{ color: colors.text }}>R$ {LIMITE_MAXIMO}</Text>
      </View>

      {/* 1. Estudante? (Switch) */}
      <View style={dynamicStyles.switchContainer}>
        <Text style={dynamicStyles.labelSwitch}>Cliente Estudante?</Text>
        <Switch
          onValueChange={setIsEstudante}
          value={isEstudante}
          trackColor={{ false: '#767577', true: colors.accent }}
          thumbColor={isEstudante ? colors.accent : (isDarkMode ? '#f4f3f4' : '#f4f3f4')}
        />
      </View>

      {/* 2. Botão de Envio (Button) */}
      <View style={localStyles.buttonContainer}>
        <Button
          title="Cadastrar"
          onPress={handleCadastro}
          color={colors.accent}
        />
      </View>

      {/* 3. Exibição dos Dados Cadastrados */}
      {dadosExibidos && (
        <View style={dynamicStyles.dadosContainer}>
          <Text style={dynamicStyles.dadosTitle}>Dados do Cliente Cadastrado</Text>
          {/* <Text style={dynamicStyles.dadosText}>**Nome:** {dadosExibidos.nome}</Text> */}
          <Text style={dynamicStyles.dadosText}><Text style={{ fontWeight: 'bold' }}>Nome:</Text> {dadosExibidos.nome}</Text>
          <Text style={dynamicStyles.dadosText}><Text style={{ fontWeight: 'bold' }}>Idade:</Text> {dadosExibidos.idade} anos</Text>
          <Text style={dynamicStyles.dadosText}><Text style={{ fontWeight: 'bold' }}>Sexo:</Text> {dadosExibidos.sexo}</Text>
          <Text style={dynamicStyles.dadosText}><Text style={{ fontWeight: 'bold' }}>Limite: R$</Text> {dadosExibidos.limite.toFixed(2)}</Text>
          <Text style={dynamicStyles.dadosText}><Text style={{ fontWeight: 'bold' }}>Estudante:</Text> {dadosExibidos.isEstudante ? 'Sim' : 'Não'}</Text>
        </View>
      )}
    </ScrollView>
  );
}

// Estilos que não dependem do tema (para melhor performance)
const localStyles = StyleSheet.create({
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderLimits: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  buttonContainer: {
    marginTop: 20,
    marginBottom: 40,
  },
});