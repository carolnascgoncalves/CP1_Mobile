import { useEffect, useState } from 'react';
import { Button, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Feather, AntDesign } from '@expo/vector-icons';

export default function App() {
  const [nome, setNome] = useState('');
  const [curso, setCurso] = useState('');
  const [disciplina, setDisciplina] = useState('');
  const [descricao, setDescricao] = useState('');
  const [infos, setInfos] = useState(null);

  const handleEnviar = () => {
    setInfos({nome, curso, disciplina, descricao});
  };

  useEffect(() => {
    if (infos) {
      console.log('As informações do aluno foram enviadas com sucesso!');
    }
  }, [infos]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.forms}>
          <Text style={styles.titulo}>Cadastro de Aluno</Text>
          <Feather name="user" size={55} color="black" />
          <TextInput placeholder='Digite seu nome:' style={styles.input} maxLength={100} value={nome} onChangeText={setNome}/>
          <AntDesign name="idcard" size={50} color="black" />
          <TextInput placeholder='Digite o nome do curso:' style={styles.input} maxLength={100} value={curso} onChangeText={setCurso}/>
          <AntDesign name="read" size={50} color="black" />
          <TextInput placeholder='Digite o nome da disciplina:' style={styles.input}  maxLength={100} value={disciplina} onChangeText={setDisciplina}/>
          <AntDesign name="file-text" size={50} color="black"/>
          <TextInput placeholder='Digite uma breve descrição:' style={styles.input} maxLength={500} multiline numberOfLines={2} value={descricao} onChangeText={setDescricao}/>
          <Button title="Enviar" onPress={handleEnviar} color="#6CC261"/>
        </View>
        {infos && (
          <View style={styles.informacao}>
            <Text style={styles.titulo}>Informações do Aluno:</Text>
            <Text style={styles.textoinput}><Text style={styles.texto}>Nome:</Text> {infos.nome}</Text>
            <Text style={styles.textoinput}><Text style={styles.texto}>Curso:</Text> {infos.curso}</Text>
            <Text style={styles.textoinput}><Text style={styles.texto}>Disciplina:</Text> {infos.disciplina}</Text>
            <Text style={styles.textoinput}><Text style={styles.texto}>Descrição:</Text> {infos.descricao}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:'#DCE0E0',
    justifyContent:'center',
  },
  scroll: {
    addingHorizontal:20,
    paddingVertical:100,
  },
  forms:{
    justifyContent:'center',
    alignItems:'center',
  },
  titulo:{
    fontSize:40,
    fontWeight:'bold',
    textAlign:'center',
    color:'#222',
    marginBottom:35,
  },
  texto:{
    fontWeight:'600',
    margin:5,
    color:'#222',
  },
  input:{
    backgroundColor:'#fff',
    width:300,
    paddingHorizontal:15,
    paddingVertical:10,
    borderRadius:10,
    margin:20,
  },
  informacao: {
    backgroundColor:'#fff',
    padding:18,
    marginTop:25,
  },
  textoinput:{
    fontSize:17,
    fontWeight:'400',
    margin:5,
    color:'#222',
  }
});