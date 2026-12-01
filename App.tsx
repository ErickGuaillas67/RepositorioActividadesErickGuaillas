import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (

    <View>
      <Text>EDUAPP</Text>
      <Text>Menu Principal</Text>
      <Button title="Mis cursos"
      onPress={() => Alert.alert('Cursos', 'Aqui estaran tus cursos')}/>
       <Button title="Mis Tareas"
      onPress={() => Alert.alert('Tareas', 'Aqui estaran tus tareas')}/>
       <Button title="Perfil"
      onPress={() => Alert.alert('Perfil', 'Aqui estaran tu Perfil')}/>
  </View>
    
  );
}

