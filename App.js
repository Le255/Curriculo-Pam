import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ImageBackground} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Currículo Belo e Charmoso</Text>
      <View style={styles.tarefas}>
        <Text style={styles.text}>
          LETICIA DE OLIVEIRA RODRIGUES DA SILVA{"\n"}
          Programadora pelo CHAT GPT;{"\n"}
          Estado civil: Casada com Caleb;{"\n"}
          Idade: 21 anos{"\n"}
          E-mail: Lele21@gmail.com;{"\n"}
          Contato: 12-3793849934;{"\n"}
          Endereço: Rua dos loucos, casa Monte Everest.
        </Text>
      </View>

      <View style={styles.tarefas}>
        <Text style={styles.text}>
          OBJETIVO:{"\n"}
          Concluir o curso de Desenvolvimento de Sistemas na ETEC Cidade Tiradentes.{"\n"}
          Spoiler: Tá difícil, tá sofrido;{"\n"}
          Fazer faculdade em Desenvolvimento de Software;{"\n"}
          Ser mãe aos 23.
        </Text>
      </View>

      <View style={styles.tarefas}>
        <Text style={styles.text}>
          FORMAÇÃO:{"\n"}
          2014-2023 Ensino Fundamental na instituição Maria Aparecida do Nascimento;{"\n"}
          2024-2026 Ensino Médio integrado com o curso técnico em DS.{"\n\n"}
          CURSOS COMPLEMENTARES:{"\n"}
          Duolingo; {"\n"}
          Crochê.
        </Text>
      </View>

      <View style={styles.tarefas}>
        <Text style={styles.text}>
          EXPERIÊNCIA:{"\n"}
          Ser uma grande fanfiqueira - infinitamente;{"\n"}
          Ser uma ótima amiga - infinitamente;{"\n"}
          Leitora de romances - até a morte; {"\n"}
          Surtar todo dia - infelizmente.
        </Text>
        <StatusBar style="auto" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF6FF',
    padding: 20,
    alignItems: 'center'
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: 1,
    textTransform: 'uppercase'
  },
  tarefas: {
    width: 550,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  text: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 24
  },
});
